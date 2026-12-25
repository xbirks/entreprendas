import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import "./style.scss";
import IconPresupuesto from "./assets/img/icon_presupuesto.svg";
import Compressor from 'compressorjs';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    tel: '',
    email: '', // Nuevo campo de correo electrónico
    service: '',
    location: '',
    contact_extra: '', // Trampa para bots
    images: [] 
  });
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [status, setStatus] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      new Compressor(file, {
        quality: 0.6,
        maxWidth: 1920,
        maxHeight: 1080,
        success(result) {
          const reader = new FileReader();
          reader.readAsDataURL(result);
          reader.onloadend = () => {
            setFormData(prev => ({
              ...prev,
              images: [...prev.images, reader.result]
            }));
            setSelectedFiles(prev => [...prev, result.name]);
          };
        },
        error(err) {
          console.error('Error during image compression:', err.message);
        },
      });
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!acceptedPolicy) {
      setStatus('error');
      alert('No has aceptado la Política de Privacidad.');
      return;
    }

    try {
      const response = await fetch('/api/sentEmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...formData, acceptedPolicy })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', tel: '', email: '', service: '', location: '', contact_extra: '', images: [] }); // Resetear formulario incluyendo email
        setSelectedFiles([]);
        setAcceptedPolicy(false);
      } else {
        const error = await response.text();
        throw new Error(error);
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setStatus('error');
    }
  };

  return (
    <div className="form__master">
      <div className="form__header">
        <div className="form__header-text">
          <h4>Pide <br /> presupuesto</h4>
          <p>o llama directamente al <Link href="tel:+34680593195">680 593 195</Link></p>
        </div>
        <Image id="iconpresu" src={IconPresupuesto} alt="Icono de Presupuesto" />
      </div>

      <form onSubmit={handleSubmit} className="form__inputs" encType="multipart/form-data">

        <input
          type="text"
          name="name"
          placeholder="¿Cómo te llamas?"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="tel"
          placeholder="¿Cuál es tu teléfono?"
          value={formData.tel}
          onChange={handleChange}
          required
          maxLength="20"
          pattern="[0-9 .+\(\)\-]{9,20}"
        />


        <input
          type="text"
          name="service"
          placeholder="¿Qué servicio necesitas?"
          value={formData.service}
          onChange={handleChange}
          required
        />




        <input
          type="text"
          name="contact_extra"
          value={formData.contact_extra}
          onChange={handleChange}
          style={{ display: 'none' }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <input type="file" id="file-upload" name="image" multiple onChange={handleFileChange} style={{ display: 'none' }} />
        <label htmlFor="file-upload" className="custom-file-upload">Haz click y sube fotos de las prendas</label>
        <div className="file-selected">
          {selectedFiles.length > 0 ? selectedFiles.join(', ') : 'Ninguna foto seleccionada'}
        </div>

        <label className="label__checkbox">
          <input type="checkbox" checked={acceptedPolicy} onChange={() => setAcceptedPolicy(!acceptedPolicy)} />
          <p>Por favor, lee y acepta nuestras políticas de privacidad antes de enviar la petición de presupuesto. Puedes leerlas haciendo <Link href="/legal/privacidad">click aquí.</Link></p>
        </label>

        <button type="submit" disabled={!acceptedPolicy} className="form__send-button">
          <p>Enviar</p>
        </button>

      </form>

      {status === 'success' && <p className="success-message">¡Qué bien! Hemos recibido tu mensaje.</p>}
      {status === 'error' && <p className="error-message">¡Oh no! Algo ha fallado. Llámanos al 680 593 195.</p>}
    </div>
  );
}

export default ContactForm;
