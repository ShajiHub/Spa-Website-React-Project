import React from 'react';
import { FooterContainer, FooterContent, FooterLink, FooterSocialIcons } from './styled/FooterStyles';


const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <div>
          <h3>Relaxation SPA</h3>
          <p>123 Wellness St, Relax City, RC 12345</p>
          <p>Email: contact@relaxationspa.com</p>
          <p>Phone: (123) 456-7890</p>
        </div>
        <FooterSocialIcons>
          <FooterLink href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</FooterLink>
          <FooterLink href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</FooterLink>
          <FooterLink href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</FooterLink>
        </FooterSocialIcons>
      </FooterContent>
      <p>&copy; 2024 Relaxation SPA. All rights reserved.</p>
    </FooterContainer>
  );
};

export default Footer;