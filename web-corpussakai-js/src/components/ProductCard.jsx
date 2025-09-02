
import React from 'react';

const ProductCard = ({ image, title, description, price }) => {
  return (
    <div style={{
      backgroundColor: '#e6f7f7',
      padding: '20px',
      margin: '10px',
      borderRadius: '8px',
      textAlign: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      flex: '1 1 200px'
    }}>
      <img src={image} alt={title} style={{ width: '100%', maxHeight: '200px', objectFit: 'contain', marginBottom: '10px' }} />
      <h3>{title}</h3>
      <p>{description}</p>
      <p style={{ fontWeight: 'bold' }}>{price}</p>
    </div>
  );
};

export default ProductCard;