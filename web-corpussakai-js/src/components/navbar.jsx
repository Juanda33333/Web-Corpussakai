
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar" style={{
      backgroundColor: '#007a5e',
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 20px',
      fontSize: '0.9rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/contacto" style={{ marginRight: '10px' }}>Agenda Cita</Link>
        <span>| demo@gmail.com</span>
      </div>
      <div>Bienvenido a Corpus Sakai</div>
      <ul style={{ listStyle: 'none', display: 'flex', margin: 0, padding: 0 }}>
        <li style={{ margin: '0 10px' }}><Link to="/">Inicio</Link></li>
        <li style={{ margin: '0 10px' }}><Link to="/nosotros">Nosotros</Link></li>
        <li style={{ margin: '0 10px' }}><Link to="/servicios">Servicios</Link></li>
        <li style={{ margin: '0 10px' }}><Link to="/productos">Productos</Link></li>
        <li style={{ margin: '0 10px' }}><Link to="/blog">Blog</Link></li>
        <li style={{ margin: '0 10px' }}><Link to="/contacto">Contacto</Link></li>
      </ul>
      <div style={{ display: 'flex' }}>
        <a href="#" style={{ margin: '0 5px' }}><img src="/assets/facebook.png" alt="FB" width="20" /></a>
        <a href="#" style={{ margin: '0 5px' }}><img src="/assets/instagram.png" alt="IG" width="20" /></a>
        <a href="#" style={{ margin: '0 5px' }}><img src="/assets/youtube.png" alt="YT" width="20" /></a>
      </div>
    </nav>
  );
};

export default Navbar;