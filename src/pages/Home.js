import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button, StyledImage, StyledList } from '../components/styled/Container';
import HeaderImg from '../assets/spa2.jpg';
// https://www.pexels.com/photo/body-care-mask-with-brush-placed-on-table-near-scattered-almonds-and-plant-6037891/
const HomePage = () => {
  const navigate = useNavigate();

  const handleBookMassageClick = () => {
    navigate('/book-appointment');
  };

  const handleBuyProductsClick = () => {
    navigate('/products');
  };

  return (
    <Container>
      
      <StyledImage src={HeaderImg}></StyledImage>
      <h1>Welcome to Relaxation SPA</h1>
      <p>
      At Relaxation SPA, we believe in the power of relaxation and rejuvenation. Our serene environment and dedicated team of professionals are here to provide you with an exceptional spa experience, tailored to your needs. From soothing massages to revitalizing facials and premium beauty products, we offer a wide range of services designed to help you unwind and rejuvenate.
      </p>
      <h3>Our Philosophy</h3>
      <p>At Relaxation SPA, we are committed to providing a holistic approach to wellness. We believe that true beauty and well-being come from within, and our goal is to help you achieve a balanced state of mind, body, and spirit. Our tranquil atmosphere and personalized services are designed to offer you a retreat from the everyday hustle and bustle, allowing you to reconnect with yourself.</p>

      <h3>Why Choose Us?</h3>
      <StyledList>
          <li><b>Experienced Staff:</b> Our team of licensed professionals is dedicated to ensuring you receive the highest quality of care. Each member of our staff is trained in the latest techniques and committed to your satisfaction.</li>
          <li><b>High-Quality Products:</b> We use only the best products in our treatments. Our carefully selected range of skincare and beauty products ensures that you receive the most effective and luxurious treatments.</li>
          <li><b>Personalized Experience:</b> We understand that every individual is unique. That’s why we offer personalized consultations and customized treatments to meet your specific needs and preferences.</li>
          <li><b>Relaxing Environment:</b> Our spa is designed to be a haven of tranquility. From the soothing music to the calming scents, every detail is curated to enhance your relaxation experience.
          </li>
      </StyledList>









      <Button onClick={handleBookMassageClick}>Book a Massage Today</Button>
      <Button onClick={handleBuyProductsClick}>Buy our Products</Button>
    </Container>
  );
};

export default HomePage;