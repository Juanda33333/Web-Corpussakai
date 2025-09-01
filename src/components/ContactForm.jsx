
import React from 'react';

const ContactForm = () => {
  return (
    <form style={{ maxWidth: '600px', margin: 'auto' }}>
      <h1>CONTÁCTENOS</h1>
      <p>Si usted desea hacer una pregunta, petición, queja, sugerencia o felicitación a Corpus Sakai por favor deje sus datos en el siguiente formulario.</p>
      <input type="text" placeholder="Nombre" style={{ width: '100%', margin: '10px 0' }} />
      <input type="email" placeholder="Correo electrónico" style={{ width: '100%', margin: '10px 0' }} />
      <input type="tel" placeholder="Celular" style={{ width: '100%', margin: '10px 0' }} />
      <textarea placeholder="Mensaje" style={{ width: '100%', margin: '10px 0', height: '100px' }}></textarea>
      <button type="submit">Enviar</button>
    </form>
  );
};

export default ContactForm;