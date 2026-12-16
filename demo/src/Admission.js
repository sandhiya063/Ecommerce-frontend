import React, { useState } from "react";
import axios from "axios";
import "./Admission.css";

function Admission() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/register", {
        name,
        email,
        phone,
        course,
      });
      setMessage("Admission Registered Successfully!");
      setName("");
      setEmail("");
      setPhone("");
      setCourse("");
    } catch (err) {
      setMessage("Registration Failed. Try again!");
    }
  };

  return (
    <div className="page">
      <form className="card" onSubmit={handleSubmit}>
        <h2>Admission Form</h2>
        <p className="subtitle">Register your seat today</p>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="Enter 10-digit number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <label>Course</label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        >
          <option value="">Select Course</option>
          <option value="BCA">B.E</option>
          <option value="B.Sc">B.Sc</option>
          <option value="B.Tech">B.Tech</option>
          <option value="MCA">MCA</option>
        </select>

        <button type="submit">Register Now</button>

        {message && <p className="msg">{message}</p>}
      </form>
    </div>
  );
}

export default Admission;