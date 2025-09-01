
import React from 'react';
import ServiceCard from '../components/ServiceCard';

const Home = () => {
  return (
    <div>
      <img src="/assets/hero.jpg" alt="Hero" style={{ width: '100%' }} />
      <section>
        <h2>¿QUIÉNES SOMOS?</h2>
        <p>Somos un centro de terapia integral ubicado en Palocabildo, Tolima. Contamos con personal profesional calificado para ofrecerte un servicio de calidad en recuperación de lesiones, rehabilitación y tratamientos de estética para poder ofrecer a nuestros clientes un servicio de calidad.</p>
      </section>
      <section>
        <h2>BIENVENIDO A CORPUS SAKAI</h2>
        <p>Contamos con años de experiencia en el mercado y nuestros clientes, para con cual ofrecemos nuestros servicios. En Corpus Sakai queremos un espacio acogedor lleno de paz para el descanso como la renovación física y mental.</p>
        <img src="/assets/hand-device.jpg" alt="Welcome" />
        <button>Leer Más</button>
      </section>
      <section>
        <h2>SERVICIOS</h2>
        <p>Nuestros principales servicios</p>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          <ServiceCard icon="/assets/heart.png" title="Fisioterapia" description="Lorem ipsum dolor sit amet. Accusantium consequuntur." />
          <ServiceCard icon="/assets/hospital.png" title="Lesiones" description="Ya sea casual por trabajo o para posture." />
          <ServiceCard icon="/assets/hand.png" title="Masajes" description="Lorem ipsum dolor amet. Accusantium consequuntur." />
          <ServiceCard icon="/assets/diamond.png" title="Osteopatía" description="Lorem ipsum dolor amet. Accusantium consequuntur." />
        </div>
      </section>
      <section>
        <h2>NUESTRA DOCTORA</h2>
        <img src="/assets/doctor.jpg" alt="Ana Giselle Rodriguez" />
        <h3>Ana Giselle Rodriguez</h3>
        <p>Nuestra principal doctora de experiencia en el campo. Con años de experiencia, para un cual ofrecemos nuestros servicios. En Corpus Sakai queremos un espacio acogedor lleno de paz para el descanso como la renovación física y mental.</p>
        <button>Leer Más</button>
      </section>
    </div>
  );
};

export default Home;