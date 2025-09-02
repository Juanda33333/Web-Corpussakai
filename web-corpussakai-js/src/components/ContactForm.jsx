
import React from 'react';

const ContactForm = () => {
  return (
    <form style={{
      maxWidth: '600px',
      margin: '40px auto',
      padding: '20px',
      backgroundColor: '#e6f7f7',
      borderRadius: '8px'
    }}>
      <h1 style={{ textAlign: 'center' }}>CONTÁCTENOS</h1>
      <p style={{ textAlign: 'center' }}>Si usted desea hacer una pregunta, petición, queja, sugerencia o felicitación a Corpus Sakai por favor deje sus datos en el siguiente formulario.</p>
      <input type="text" placeholder="Nombre" style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ccc', borderRadius: '4px' }} />
      <input type="email" placeholder="Correo electrónico" style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ccc', borderRadius: '4px' }} />
      <input type="tel" placeholder="Celular" style={{ width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ccc', borderRadius: '4px' }} />
      <textarea placeholder="Mensaje" style={{ width: '100%', padding: '10px', margin: '10px 0', height: '100px', border: '1px solid #ccc', borderRadius: '4px' }}></textarea>
      <button type="submit" style={{ backgroundColor: '#007a5e', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Enviar</button>
    </form>
  );
};

export default ContactForm;