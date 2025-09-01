
import React from 'react';

const Footer = () => {
  return (
    <footer className="green-bg" style={{ padding: '20px', display: 'flex', justifyContent: 'space-around' }}>
      <div>
        <img src="/assets/logo.png" alt="Centro de Terapia Integral" />
        <p>Somos un centro de terapia integral. Nuestros servicios incluyen terapias de recuperación de lesiones, rehabilitación y tratamientos de estética para poder ofrecer a nuestros clientes un servicio de calidad.</p>
      </div>
      <div>
        <h4>SERVICIOS</h4>
        <ul>
          <li>Fisioterapia</li>
          <li>Masajes Relajante</li>
          <li>Recuperación de Lesiones</li>
          <li>Agenda Cita</li>
        </ul>
      </div>
      <div>
        <h4>ATENDEMOS</h4>
        <p>LUNES A VIERNES 8:00 AM - 5:00 PM</p>
        <p>SÁBADOS 8:00 AM - 4:00 PM</p>
        <p>Agenda tu Cita</p>
      </div>
      <div>
        <h4>Redes Sociales</h4>
        <ul>
          <li>Facebook</li>
          <li>Twitter</li>
          <li>LinkedIn</li>
          <li>Instagram</li>
        </ul>
      </div>
      <div style={{ width: '100%', textAlign: 'center' }}>
        <p>Copyright 2023 © Corpus Sakai. Todos los derechos reservados.</p>
        <p>Designed by Creator Cats</p>
      </div>
    </footer>
  );
};

export default Footer;