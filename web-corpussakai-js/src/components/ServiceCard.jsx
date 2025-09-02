
import React from 'react';

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div style={{
      backgroundColor: '#f0f8ff',
      padding: '20px',
      margin: '10px',
      borderRadius: '8px',
      textAlign: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      flex: '1 1 200px'
    }}>
      <img src={icon} alt={title} style={{ width: '50px', marginBottom: '10px' }} />
      <h3>{title}</h3>
      <p>{description}</p>
      <button style={{ backgroundColor: '#ff7f50', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px' }}>Leer Más</button>
    </div>
  );
};

export default ServiceCard;