import React, { useEffect, useState } from "react";
import "./Order.css";

function Shop({ cart, setCart, addToCart, goToTracking }) {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Checkout form fields
  const [orderName, setOrderName] = useState("");
  const [orderContact, setOrderContact] = useState("");
  const [orderLocation, setOrderLocation] = useState("");
  const [orderPayment, setOrderPayment] = useState("Online Pay");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  const categories = ["All", "Electronics", "Fashion", "Accessories", "Home"];

  const filteredProducts = products.filter((p) => {
    const matchCategory = category === "All" || p.category === category;
    const matchSearch = p.orderedProduct.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.productDetails !== productId));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.orderPrice * item.qty, 0);

  const placeOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Your cart is empty!");

    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderName,
        orderContact,
        orderLocation,
        orderPayment,
        items: cart,
      }),
    });

    if (res.ok) {
      setCart([]);
      setOrderName("");
      setOrderContact("");
      setOrderLocation("");
      goToTracking(); // Redirect to Order Tracking page
    }
  };

  return (
    <div className="container">
      {/* Shop Header */}
      <div className="header">
        <div>
          <h1>E-Commerce Store</h1>
          <p>Browse products, add to cart, and track your orders live.</p>
        </div>
        <span className="secure-badge">✓ Free Delivery</span>
      </div>

      {/* Search & Category Filter */}
      <div className="shop-controls">
        <input
          type="text"
          className="shop-search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Shop Layout: Products + Cart */}
      <div className="shop-layout">
        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.productDetails} className="card product-card">
              <img src={product.productImage} alt={product.orderedProduct} />
              <span className="cat-tag">{product.category}</span>
              <h4>{product.orderedProduct}</h4>
              <p className="small-text">ID: {product.productDetails}</p>
              <div className="product-card-bottom">
                <strong className="price">₹{product.orderPrice}</strong>
                <button className="add-btn" onClick={() => addToCart(product)}>
                  + Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart & Checkout Sidebar */}
        <div className="card cart-box">
          <h3>Your Cart ({cart.length})</h3>

          {cart.length === 0 ? (
            <p className="small-text" style={{ marginTop: "12px" }}>
              Cart is empty. Add products to place an order.
            </p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.productDetails} className="cart-item">
                    <div>
                      <strong>{item.orderedProduct}</strong>
                      <p className="small-text">
                        ₹{item.orderPrice} × {item.qty}
                      </p>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.productDetails)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-total">
                <span>Total</span>
                <strong>₹{totalPrice}</strong>
              </div>

              <form className="checkout-form" onSubmit={placeOrder}>
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={orderName}
                  onChange={(e) => setOrderName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Contact Number (+91 ...)"
                  value={orderContact}
                  onChange={(e) => setOrderContact(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Delivery Location (City)"
                  value={orderLocation}
                  onChange={(e) => setOrderLocation(e.target.value)}
                  required
                />
                <select
                  value={orderPayment}
                  onChange={(e) => setOrderPayment(e.target.value)}
                >
                  <option value="Online Pay">Online Pay</option>
                  <option value="UPI">UPI</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
                <button type="submit" className="invoice-btn full-btn">
                  Place Order
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Shop;