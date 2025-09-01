
import React from 'react';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  return (
    <div>
      <h1>Servicios</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <ServiceCard icon="/assets/heart.png" title="Fisioterapia" description="Lorem ipsum dolor sit amet. Accusantium consequuntur." />
        <ServiceCard icon="/assets/hospital.png" title="Lesiones" description="Ya sea casual por trabajo o para posture." />
        <ServiceCard icon="/assets/hand.png" title="Masajes" description="Lorem ipsum dolor amet. Accusantium consequuntur." />
        <ServiceCard icon="/assets/diamond.png" title="Osteopatía" description="Lorem ipsum dolor amet. Accusantium consequuntur." />
      </div>
    </div>
  );
};

export default Services;