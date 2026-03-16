import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background-color: #333;
  color: #fff;
  text-align: center;
  padding: 20px 0;
`;

export const FooterContent = styled.div`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  padding: 20px;
  border-bottom: 1px solid #555;

  div {
    margin: 10px 0;
  }

  h3 {
    margin-bottom: 10px;
  }

  p {
    margin: 5px 0;
  }
`;

export const FooterLink = styled.a`
  color: #fff;
  margin: 0 10px;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const FooterSocialIcons = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

`;