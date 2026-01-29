import { useState } from 'react'
import './App.css'
import NavbarComponent from './shared-components/Navbar-Component'
import FooterComponent from './shared-components/Footer-Component'
import Home from './pages/home'
import AboutUs from './pages/About-Us'
import Services from './pages/Services'
import ContactUs from './pages/Contact-Us'
import {BrowserRouter, Routes, Route} from 'react-router-dom'





function App() {
  return (

    <BrowserRouter>
     <NavbarComponent/>
    <Routes>
      <Route path="/home" element={<Home/>}/>
      <Route path="/aboutus" element={<AboutUs/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/contactus" element={<ContactUs/>}/>
       </Routes>
     <FooterComponent/>
    </BrowserRouter>
  );
}

export default App;
