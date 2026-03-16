import React from 'react';
import logo from '../assets/logo.jpg';
import { Link } from 'react-router-dom';
import { HeaderContainer, Logo, Nav } from './styled/HeaderStyles';

const Header = () => {
  return (
    <HeaderContainer>
      <Logo src={logo} alt="Relaxation SPA Logo" />
      {/* https://www.cleanpng.com/png-wellness-spa-icon-plant-icon-spa-icon-7680734/ */}
      <Nav>
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/products">Products</Link>
        <Link to="/book-appointment">Book Appointment</Link>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
