import React, { useState } from 'react';
import './App.css'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import SearchResultsPage from './components/TrainSearchResults';
import TicketBookingPage from './components/TicketBookingPage';
import Login from './components/Login';
import NotFoundPage from './pages/NotFoundPage';
import Footer from './components/Footer';
import TermsOfUsePage from './pages/TermsOfUsePage';
import CustomerServicePage from './pages/CustomerServicePage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <>
      <Router>
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} user={user} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<SearchResultsPage user={user}/>} />
          <Route path="/book-ticket" element={<TicketBookingPage user={user}/>} />
          <Route path="/login" element={<Login onLogin={handleLogin}/>} />
          <Route path="/terms-of-use" element={<TermsOfUsePage />} />
          <Route path='/CustomerService' element={<CustomerServicePage/>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      <Footer />
      </Router>
    </>
  );
}

export default App;
