import React, { useState } from 'react';

import { Container } from '../components/styled/Container';
import { Button } from '../components/styled/Container';
import { StyledForm, StyledLabel, StyledInput, StyledSelect, StyledTextarea } from '../components/styled/FormStyles';


const BookAppointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    service: 'Manicure',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Appointment booked successfully!');
    setFormData({
      name: '',
      service: 'Manicure',
      phone: '',
      message: '',
    });
  };

  return (
    <Container>
      <h1>Book an Appointment</h1>
      <StyledForm onSubmit={handleSubmit}>
        <StyledLabel>
          Name:
          <StyledInput type="text" name="name" value={formData.name} onChange={handleChange} required />
        </StyledLabel>
        <StyledLabel>
          Type of Service:
          <StyledSelect name="service" value={formData.service} onChange={handleChange}>
            <option value="Manicure">Manicure</option>
            <option value="Pedicure">Pedicure</option>
            <option value="Massage">Massage</option>
          </StyledSelect>
        </StyledLabel>
        <StyledLabel>
          Phone Number:
          <StyledInput type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
        </StyledLabel>
        <StyledLabel>
          Message:
          <StyledTextarea name="message" value={formData.message} onChange={handleChange} required />
        </StyledLabel>
        <Button type="submit">Submit</Button>
      </StyledForm>
    </Container>
  );
};

export default BookAppointment;