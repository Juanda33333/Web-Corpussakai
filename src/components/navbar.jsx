
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar" style={{ backgroundColor: '#228B22', color: 'white', display: 'flex', justifyContent: 'space-between', padding: '10px' }}>
      <div>
        <Link to="/contacto" className="btn">Agenda Cita</Link>
        <span> | demo@gmail.com</span>
      </div>
      <div>Bienvenido a Corpus Sakai</div>
      <ul style={{ listStyle: 'none', display: 'flex' }}>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/nosotros">Nosotros</Link></li>
        <li><Link to="/servicios">Servicios</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/blog">Blog</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
      <div>
        <a href="#"><img src="/assets/facebook.png" alt="FB" /></a>
        <a href="#"><img src="/assets/instagram.png" alt="IG" /></a>
        <a href="#"><img src="/assets/youtube.png" alt="YT" /></a>
      </div>
    </nav>
  );
};

export default Navbar;