import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UserShopPage() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const placeOrder = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/orders', {
      customerName,
      address,
      productName: selectedProduct.name,
      price: selectedProduct.price
    });
    setOrderSuccess(res.data);
    setSelectedProduct(null);
    setCustomerName('');
    setAddress('');
  };

  return (
    <div>
      <h2 className="page-title">Shop Products</h2>

      {orderSuccess && (
        <div className="alert-success">
          <strong>Order Placed Successfully!</strong> Your Order ID is: <b>{orderSuccess.orderId}</b> (Copy this ID to track your order).
        </div>
      )}

      {selectedProduct && (
        <div className="form-card">
          <h3>Ordering: {selectedProduct.name} (₹{selectedProduct.price})</h3>
          <form onSubmit={placeOrder} className="form-row">
            <input className="input-field" placeholder="Your Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
            <input className="input-field" placeholder="Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
            <button type="submit" className="btn btn-success">Confirm Order</button>
            <button type="button" className="btn btn-secondary" onClick={() => setSelectedProduct(null)}>Cancel</button>
          </form>
        </div>
      )}

      <div className="product-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <div>
              <img src={p.image} alt={p.name} className="product-img" />
              <h3 className="product-title">{p.name}</h3>
              <p className="product-desc">{p.description}</p>
            </div>
            <div>
              <p className="product-price">₹{p.price}</p>
              <button className="btn btn-primary btn-full" onClick={() => setSelectedProduct(p)}>
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default UserShopPage;