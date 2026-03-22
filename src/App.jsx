import React from 'react';
import { appConstants } from './constant/AppConstants';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Header from './Component/Header/Header';
import Footer from './Component/Footer/Footer';

import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import HomePage from './pages/Home/HomePage';

const App = () => {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <Header />
      {/* <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav> */}

      {/* Routes */}
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */} 
        
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>


      <Footer />
    </BrowserRouter>
  )
}

export default App