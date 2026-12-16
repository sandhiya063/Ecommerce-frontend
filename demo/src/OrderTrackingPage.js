import React, { useState } from 'react';
import axios from 'axios';

function OrderTrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState('');

  const trackOrder = async (e) => {
    e.preventDefault();
    setError('');
    setOrderData(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/orders/${orderId.trim()}`);
      setOrderData(res.data);
    } catch (err) {
      setError("Invalid Order ID. Please check and try again.");
    }
  };

  return (
    <div>
      <h2 className="page-title">Track Your Order</h2>
      <div className="form-card" style={{ maxWidth: '500px' }}>
        <form onSubmit={trackOrder} className="form-row">
          <input className="input-field" placeholder="Enter Order ID (e.g., ORD1234)" value={orderId} onChange={(e) => setOrderId(e.target.value)} required />
          <button type="submit" className="btn btn-primary">Track</button>
        </form>
      </div>

      {error && <p className="alert-error">{error}</p>}

      {orderData && (
        <div className="track-card">
          <h3>Order ID: {orderData.orderId}</h3>
          <p><strong>Product:</strong> {orderData.productName}</p>
          <p><strong>Price:</strong> ₹{orderData.price}</p>
          <p><strong>Customer:</strong> {orderData.customerName}</p>
          <p><strong>Address:</strong> {orderData.address}</p>
          <p><strong>Current Status:</strong> <span className="status-badge">{orderData.status}</span></p>
        </div>
      )}
    </div>
  );
}
export default OrderTrackingPage;