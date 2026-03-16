import styled from 'styled-components';

export const Container = styled.div`
  padding:0;
  margin:0;

  h1{
  text-shadow: #023 1px 0 1px;

  }
  h3{
  padding:2px;
  text-shadow: #0A3 1px 0 1px;
  // color:green;
  }
  .services, .products {
    display: flex;
  }
 
  .products {
    justify-content: space-around;
    flex-wrap: wrap;
  }

  .service, .product {
       cursor: pointer;
  }
  .service{
      flex:1;
         
  }
  .product{
      padding: 20px;
      margin: 10px;
      clip-path: polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%);
  }
  .product-wrap {
      filter: drop-shadow(20px 15px 20px rgba(50, 50, 0, 0.5));
  }
  
  img {
    max-width: 100%;
  }
`;

export const StyledImage = styled.img`
  width: 100%;
  height: 300px; /* Set the desired height */
  object-fit: cover; /* Ensures the image covers the area without stretching */
  margin-bottom: 1rem;
`;

export const Button = styled.button`
  margin: 10px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  background-color: #CC7722;
  color: #fff;
  border: none;
  border-radius: 5px;

  &:hover {
    background-color: #B87333;
  }
`;


export const StyledList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    padding: 10px 60px;
    text-align:left;
  
  
  }

 
`;




