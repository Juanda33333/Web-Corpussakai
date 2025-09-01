
import React from 'react';

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <img src={icon} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <button>Leer Más</button>
    </div>
  );
};

export default ServiceCard;