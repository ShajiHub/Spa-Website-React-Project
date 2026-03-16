import React, { useState } from 'react';
import manicureImg from '../assets/manicure.jpg';
import pedicureImg from '../assets/pedicure.jpg';
import massageImg from '../assets/massage.jpg';
import { Container } from '../components/styled/Container';

const services = [
  { id: 1, name: 'Manicure', price: 30, img: manicureImg },
  { id: 2, name: 'Pedicure', price: 40, img: pedicureImg },
  { id: 3, name: 'Massage', price: 60, img: massageImg },
];
// https://www.pexels.com/photo/green-manicure-art-close-up-photo-704815/
// https://www.pexels.com/photo/person-in-gray-pants-standing-on-white-floor-4684181/
// https://www.pexels.com/photo/woman-in-awhite-towel-3212164/

const Services = () => {
  const [total, setTotal] = useState(0);

  const addToTotal = (price) => {
    setTotal(total + price);
  };

  return (
    <Container>
      <h1>Our Services</h1>
      
      <div className="services">
        {services.map(service => (
          <div key={service.id} className="service" onClick={() => addToTotal(service.price)}>
            <img src={service.img} alt={service.name} />
            <h3>{service.name}</h3>
            <span>${service.price}</span>
          </div>
        ))}
   </div>
   <h2>Total: ${total}</h2>
   </Container>
  );
};

export default Services;