import React, { useState } from "react";
import "./Modal.css";

const Modal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch("https://68986980ddf05523e55ed4e8.mockapi.io/home/umarov", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      alert("Ma'lumotlar yuborildi ✅");
      setFormData({ name: "", email: "", phone: "" });
      onClose();
    } catch (error) {
      console.error("Xatolik:", error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2>Buy Property</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="modal-input"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="modal-input"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="modal-input"
          />
          <div className="modal-actions">
            <button type="submit" className="modal-submit">Submit</button>
            <button type="button" onClick={onClose} className="modal-close">Close</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
