import React, { useContext } from 'react';
import { appConstants } from './constant/AppConstants';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import UserDataProvider from './context/UserDataProvider/UserDataProvider';

import Header from './Component/Header/Header';
import Footer from './Component/Footer/Footer';


import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import HomePage from './pages/Home/HomePage';
import Signup from './pages/Singup/Signup';
import Login from './pages/Login/Login';

import './App.css';

const App = () => {
  return (
    <UserDataProvider>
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
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>


      <Footer />
    </BrowserRouter>
    </UserDataProvider>
  )
}

export default App