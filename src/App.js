
import './App.css';

import {  BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Products from './pages/Products';
import BookAppointment from './pages/BookAppointment';




function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/book-appointment" element={< BookAppointment />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
