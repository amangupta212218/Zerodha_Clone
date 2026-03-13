import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from './landing/home/HomePage';
import Pricing from './landing/pricing/Pricing';
import Product from './landing/product/Product';
import Signup from './landing/signup/Signup';
import Support from './landing/support/Support';
import About from './landing/about/About';
import Navbar from './Navbar';
import Footer from './Footer';
import NotFound from './NotFound';



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/product' element={<Product/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/support' element={<Support/>}/>
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer/>
  </BrowserRouter>
)
