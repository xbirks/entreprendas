import sharp from 'sharp';
import nodemailer from 'nodemailer';
import { rateLimit } from '../../lib/rateLimit';
import { isCleanText, isSameOrigin, isTrapFilled, normalizePhone } from '../../lib/formGuard';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '7mb',
    },
  },
};

// Las fotos llegan de desconocidos: solo se abren JPEG, PNG y WebP, sea cual sea el tipo declarado.
sharp.block({ operation: ['VipsForeignLoad'] });
sharp.unblock({
  operation: ['VipsForeignLoadJpeg', 'VipsForeignLoadPng', 'VipsForeignLoadWebp'],
});

const MAX_IMAGES = 8;
const MAX_INPUT_PIXELS = 25_000_000;
const ALLOWED_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/heic', 'image/webp']);

const escapeHtml = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  if (!rateLimit(req, { max: 5, windowMs: 15 * 60 * 1000 })) {
    return res.status(429).json({ message: 'Demasiados intentos, espera unos minutos.' });
  }

  if (!isSameOrigin(req) || isTrapFilled(req.body)) {
    return res.status(400).json({ message: 'Petición no válida.' });
  }

  const { name, service, images = [], acceptedPolicy } = req.body || {};
  const tel = normalizePhone(req.body?.tel);

  if (!acceptedPolicy) {
    return res.status(400).json({ message: 'Debes aceptar la política de privacidad.' });
  }
  if (!tel || !isCleanText(name, { maxLength: 80 }) || !isCleanText(service, { maxLength: 1000, maxLinks: 2 })) {
    return res.status(400).json({ message: 'Revisa los datos del formulario.' });
  }
  if (!Array.isArray(images) || images.length > MAX_IMAGES) {
    return res.status(400).json({ message: `Máximo ${MAX_IMAGES} imágenes.` });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // De una en una, para no disparar la memoria.
  const attachments = [];
  for (const [index, image] of images.entries()) {
    const matches = typeof image === 'string' && image.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || !ALLOWED_MIME.has(matches[1].toLowerCase())) continue;

    try {
      const content = await sharp(Buffer.from(matches[2], 'base64'), { limitInputPixels: MAX_INPUT_PIXELS })
        .resize({ width: 900, height: 1600, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 40 })
        .toBuffer();
      attachments.push({ filename: `Image${index + 1}.jpeg`, content });
    } catch (error) {
      console.error(`Foto ${index + 1} descartada:`, error.message);
    }
  }

  const safeName = escapeHtml(name);
  const safeTel = escapeHtml(tel);
  const safeService = escapeHtml(service);

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_EMAIL_TO,
    subject: `NUEVO TRABAJO para ${safeName}`,
    html: `
      <p>Nombre: ${safeName}</p>
      <p>Teléfono: <a href="https://wa.me/34${encodeURIComponent(tel)}">${safeTel}</a></p>
      <p>Servicio: ${safeService}</p>
    `,
    attachments,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email' });
  }
}
