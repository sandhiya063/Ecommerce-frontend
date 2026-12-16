import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', description: '', image: '' });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const prodRes = await axios.get('http://localhost:5000/api/products');
    setProducts(prodRes.data);
    const ordRes = await axios.get('http://localhost:5000/api/orders');
    setOrders(ordRes.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`http://localhost:5000/api/products/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post('http://localhost:5000/api/products', form);
    }
    setForm({ name: '', price: '', description: '', image: '' });
    fetchData();
  };

  const handleEdit = (p) => {
    setEditId(p._id);
    setForm({ name: p.name, price: p.price, description: p.description, image: p.image });
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchData();
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    await axios.put(`http://localhost:5000/api/orders/${orderId}`, { status: newStatus });
    fetchData();
  };

  return (
    <div>
      <h2 className="page-title">Admin Control - Manage Products</h2>
      <div className="form-card">
        <form onSubmit={handleSubmit} className="form-row">
          <input className="input-field" placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="input-field" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input className="input-field" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <input className="input-field" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
          <button type="submit" className="btn btn-primary">
            {editId ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr><th>Name</th><th>Price</th><th>Description</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.description}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="page-title">Manage Customer Orders</h2>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Status</th><th>Update Status</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td><b>{o.orderId}</b></td>
                <td>{o.customerName}</td>
                <td>{o.productName}</td>
                <td><span className="status-badge">{o.status}</span></td>
                <td>
                  <select className="select-status" value={o.status} onChange={(e) => updateOrderStatus(o.orderId, e.target.value)}>
                    <option value="Order Placed">Order Placed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AdminPage;