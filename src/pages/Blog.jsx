
import React from 'react';
import BlogCard from '../components/BlogCard';

const Blog = () => {
  return (
    <div>
      <h1>ALTERNATIVAS Medicina</h1>
      <p>Subido el: June 22, 2023</p>
      <img src="/assets/pills.jpg" alt="Medicina" />
      <p>Aliqua id fugiat nostrud irure ex duis ea quis id quis ad et. Sunt qui esse pariatur duis deserunt mollit dolore cillum minim tempor enim. Elit aute irure tempor cupidatat incididunt sint deserunt ut voluptate aute id deserunt nisi. Aliqua id fugiat nostrud irure ex duis ea quis id quis ad et. Sunt qui esse pariatur duis deserunt mollit dolore cillum minim tempor enim. {/* ... texto completo lorem */}</p>
      <h2>OTROS ARTÍCULOS</h2>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <BlogCard date="25 July 2018" title="Lorem ipsum dolor sit amet, consectetur adipiscing elit." image="/assets/card1.jpg" description="Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem has been the industry's standard" />
        <BlogCard date="25 July 2018" title="Proin vel sem lorem rhoncus lacinia." image="/assets/card2.jpg" description="Lorem ipsum is simply dummy..." />
        <BlogCard date="25 July 2018" title="Other one magna a tellus mollis rutrum." image="/assets/card3.jpg" description="Lorem ipsum is simply dummy..." />
      </div>
    </div>
  );
};

export default Blog;