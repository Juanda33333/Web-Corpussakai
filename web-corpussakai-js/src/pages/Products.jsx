// src/pages/Products.jsx
import React from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  return (
    <main className="section">
      <h1>NUESTROS PRODUCTOS</h1>
      <p>Conoce algunos de nuestros productos</p>
      <h2>Productos mas solicitados</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <ProductCard image="/assets/supernova.jpg" title="SUPER NOVA | Caja con 36 Sobres de 10 g c/u" description="Contiene Vitamina B y aminoacidos. Complementa tu dieta con minerales que necesita tu organismo y evita la produccion de" price="$ 150.000" />
        <ProductCard image="/assets/lotus.jpg" title="LOTUS | Caja con 36 sobres de 10g c/u" description="Contiene y la sal intestinal por su contenido de fibra de avena y manzana. Fortalece tu sistema digestivo con sus probioticos." price="$ 123.45" />
        <ProductCard image="/assets/antara.jpg" title="ANTARA FRESA Bon | 100 g" description="Los proteinas incluidas en este suplemento reemplazan las perdidas por el tiempo, a que promueven la sin" price="$ 123.45" />
        <ProductCard image="/assets/kosmos.jpg" title="Kosmos Junior" description="Mejora la salud de alimentacion de los ninos. Incluye Vitaminas, Equinacea y Zinc entre otros elementos." price="$ 115.000" />
        {/* Agregar más placeholders según las imágenes */}
        <ProductCard image="/assets/placeholder.jpg" title="Product title" description="" price="$ 123.45" />
        {/* ... */}
      </div>
    </main>
  );
};

export default Products;