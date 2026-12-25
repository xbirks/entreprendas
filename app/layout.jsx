import "./style.scss";
import Header from './components/header.jsx';
import Footer from "./components/footer.jsx";
import { Analytics } from "@vercel/analytics/next";
import './globals.css';


export const metadata = {
  metadataBase: new URL('https://www.entreprendas.es'),
  alternates: {
    canonical: 'https://www.entreprendas.es',
  },

  //GENERIC
  title: 'Arreglo de ropa BARATO en Valencia y alrededores | ENTRE PRENDAS',
  description: '10 años de experiencia como modista en Valencia. Arreglo de pantalones, vestidos, trajes de fallera y más. Servicio rápido y económico.',
  applicationName: 'ENTREPRENDAS',
  keywords: [
    'arreglo de ropa en Manises',
    'ajuste de vestidos en Mislata',
    'modista profesional en Quart de Poblet',
    'arreglo de trajes en Aldaia',
    'ajuste de pantalones en Burjassot',
    'servicio de sastrería en Xirivella',
    'reparación de cremalleras en Paterna',
    'arreglo de camisas en Alaquàs',
    'ajuste de faldas en Torrent',
    'personalización de ropa en Paiporta',
    'reemplazo de botones en Riba-roja de Túria',
    'ajuste de chaquetas en Godella',
    'costurera profesional en Montcada',
    'servicio de arreglos de ropa en La Cañada',
    'ajuste de ropa de fiesta en Benetússer',
    'transformación de prendas en Catarroja'
  ],

  authors: [{ name: 'Andrés Ortega', url: 'https://www.ermo.es' }],
  creator: 'Andrés Ortega',
  publisher: 'Andrés Ortega',
  robots: 'index, follow',
  revisitAfter: '7 days',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  contentLanguage: 'es',
  language: 'es',

  // META
  openGraph: {
    title: 'Arreglo de ropa BARATO en Valencia y alrededores | ENTRE PRENDAS',
    description: '10 años de experiencia como modista en Valencia. Ofrecemos composturas de pantalones, camisas, faldas, vestidos de novia, trajes de fallera... Servicio barato y eficiente.',
    url: 'https://www.entreprendas.es',
    type: 'website',
    images: [
      {
        url: 'https://www.entreprendas.es/seo/meta-1200x630.jpg',
        width: 1200,
        height: 630,
        alt: 'Descripción de la imagen',
      },
    ],
    site_name: 'Arreglo de ropa BARATO en Valencia y alrededores | ENTRE PRENDAS',
    locale: 'es_ES',
  },

  // TWITTER
  twitter: {
    card: 'summary_large_image',
    site: '@entreprendas.es',
    creator: '@entreprendas.es',
    title: 'Arreglo de ropa BARATO en Valencia y alrededores | ENTRE PRENDAS',
    description: '10 años de experiencia como modista en Valencia. Ofrecemos composturas de pantalones, camisas, faldas, vestidos de novia, trajes de fallera... Servicio barato y eficiente.',
    images: ['https://www.entreprendas.es/seo/twitter-1200x600.jpg'],
  },

  //APPLE
  appleTouchIcon: 'https://www.entreprendas.es/seo/favicon_500x500.png',
  appleTouchStartupImage: 'https://www.entreprendas.es/seo/favicon_500x500.png',





  //SECURITY
  contentSecurityPolicy: "default-src 'self'; img-src 'self' https://www.entreprendas.es; script-src 'self' https://apis.google.com",
  referrerPolicy: 'no-referrer-when-downgrade',
  xContentTypeOptions: 'nosniff',
  xFrameOptions: 'DENY',
  xXssProtection: '1; mode=block',
  permissionsPolicy: "geolocation=(self)",


}


export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="https://use.typekit.net/usg7enf.css"></link>


        <meta name="theme-color" content="#6BDB8A" />
        <meta name="background-color" content="#0D403B" />

        <meta name="robots" content="index, follow" />
        <link rel="icon" href="https://www.entreprendas.es/seo/favicon_500x500.png" title="Ícono de la pestaña" type="image/png" />
        <link rel="apple-touch-icon" sizes="180x180" href="https://www.entreprendas.es/seo/ios_180x180.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "http://schema.org",
                "@type": "WebSite",
                "url": "https://www.entreprendas.es",
                "name": "Entre Prendas"
              },
              {
                "@context": "http://schema.org",
                "@type": "Organization",
                "name": "Entre Prendas",
                "description": "Arreglo de ropa BARATO en Valencia con 10 años de experiencia",
                "email": "andresortega@ermo.es",
                "logo": "https://www.entreprendas.es/seo/favicon_500x500.png",
                "url": "https://www.entreprendas.es"
              },
              {
                "@context": "http://schema.org",
                "@type": "LocalBusiness",
                "logo": "https://www.entreprendas.es/seo/favicon_500x500.png",
                "name": "Entre Prendas",
                "description": "Arreglo de ropa BARATO en Valencia con 10 años de experiencia",
                "image": "https://www.entreprendas.es/seo/meta-1200x630.jpg",
                "url": "https://www.entreprendas.es",
                "hasMap": "#",
                "telephone": "680593195",
                "priceRange": "$",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Pl. Rafael Atard, 20A, piso 2 puerta 3",
                  "addressLocality": "Manises",
                  "addressRegion": "València",
                  "postalCode": "46940"
                }
              }
            ])
          }}
        />
      </head>
      <body>





        <div className="master__gartalia">
          <Header />
          {children}
          <Footer />
          <Analytics />
        </div>
      </body>
    </html>
  );
}