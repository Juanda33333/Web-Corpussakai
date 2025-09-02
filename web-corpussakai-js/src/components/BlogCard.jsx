
import React from 'react';

const BlogCard = ({ date, title, description, image }) => {
  return (
    <div style={{
      backgroundColor: '#e6f7f7',
      padding: '20px',
      margin: '10px',
      borderRadius: '8px',
      textAlign: 'left',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      flex: '1 1 300px'
    }}>
      <img src={image} alt={title} style={{ width: '100%', borderRadius: '4px', marginBottom: '10px' }} />
      <p style={{ fontSize: '0.8rem', color: '#888' }}>{date}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      <button style={{ backgroundColor: '#007a5e', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px' }}>Leer Más</button>
    </div>
  );
};

export default BlogCard;