import React, { useState } from 'react';
import { Container } from '../components/styled/Container';

const products = [
  { id: 1, name: 'Product 1', price: 10, bg: '#f0e68c' },
  { id: 2, name: 'Product 2', price: 20, bg: '#ffb6c1' },
  { id: 3, name: 'Product 3', price: 30, bg: '#add8e6' },
  { id: 4, name: 'Product 4', price: 40, bg: '#90ee90' },
];

const Products = () => {
  const [subtotal, setSubtotal] = useState(0);

  const addToSubtotal = (price) => {
    setSubtotal(subtotal + price);
  };

  const total = subtotal * 1.13;

  return (
    <Container>
      <h1>Our Products</h1>
      <div className="product-wrap">
        <div className="products">
          {products.map(product => (
            <div key={product.id} className="product" onClick={() => addToSubtotal(product.price)} style={{ backgroundColor: product.bg }}>
              <h2>{product.name}</h2>
              <p>${product.price}</p>
            </div>
          ))}
        </div>
      </div>
      <h2>Subtotal: ${subtotal.toFixed(2)}</h2>
      <h2>Total (incl. tax): ${total.toFixed(2)}</h2>
    </Container>
  );
};

export default Products;