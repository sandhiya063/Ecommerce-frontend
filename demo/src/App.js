import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AdminPage from './AdminPage';
import UserShopPage from './UserShopPage';
import OrderTrackingPage from './OrderTrackingPage';
import './App.css'; // CSS file imported here

function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navbar-brand">MiniShop</Link>
        <div className="nav-links">
          <Link to="/">User Shop</Link>
          <Link to="/track">Track Order</Link>
          <Link to="/admin">Admin Control</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<UserShopPage />} />
          <Route path="/track" element={<OrderTrackingPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;