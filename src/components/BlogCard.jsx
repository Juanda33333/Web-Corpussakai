
import React from 'react';

const BlogCard = ({ date, title, description, image }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <img src={image} alt={title} />
      <p>{date}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      <button>Read More</button>
    </div>
  );
};

export default BlogCard;