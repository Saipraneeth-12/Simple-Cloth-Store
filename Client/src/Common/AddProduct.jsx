import React, { useState, useContext } from "react";
import axios from "axios";
import { loginUserContext } from "../Context/UserLoginContext";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../constants/api";

function Sellcommo() {
  const { currentUser } = useContext(loginUserContext); 
  const navigate=useNavigate()
  const [formData, setFormData] = useState({
    wearType: "",
    brandImgUrl: "",
    brand: "",
    price: "",
    gender: "",
    ageGroup: "",
    size: "",
    category: "",
    stock: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser || !currentUser._id) {
      alert("Admin not logged in!");
      return;
    }

    const payload = {
      wearType: formData.wearType, 
      brands: [
        {
          brandImg: formData.brandImgUrl,
          brand: formData.brand,
          price: parseFloat(formData.price),
          gender: formData.gender,
          size: formData.size,
          ageGroup: formData.ageGroup,
          category: formData.category.toLowerCase(),
          stock: parseInt(formData.stock),
          review:[],
          adminId: currentUser._id, 
        },
      ],
    };

    try {
      const response = await axios.post(`${API_BASE_URL}/brand-Api/brands/add`, payload);
      console.log("Success:", response.data);
      alert("Brand details added successfully!");
      

      setFormData({
        wearType: "",
        brandImgUrl: "",
        brand: "",
        price: "",
        gender: "",
        ageGroup: "",
        size: "",
        category: "",
        stock: "",
      });
      navigate("/store/add-product")
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error.message);
      alert("Error adding brand details.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🛍️ Add New Brand</h2>
      <form onSubmit={handleSubmit} className="p-4 border rounded shadow bg-light">
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Wear Type</label>
            <select className="form-select" name="wearType" value={formData.wearType} onChange={handleChange} required>
              <option value="">Select Wear Type</option>
              <option value="shirts">Shirts</option>
              <option value="t-shirts">T-Shirts</option>
              <option value="pants">Pants</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Brand Image URL</label>
            <input type="text" className="form-control" name="brandImgUrl" value={formData.brandImgUrl} onChange={handleChange} required />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Brand Name</label>
            <input type="text" className="form-control" name="brand" value={formData.brand} onChange={handleChange} required />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Price ($)</label>
            <input type="number" className="form-control" name="price" value={formData.price} onChange={handleChange} required />
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Gender</label>
            <select className="form-select" name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="U">Unisex</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Age Group</label>
            <select className="form-select" name="ageGroup" value={formData.ageGroup} onChange={handleChange} required>
              <option value="">Select Age Group</option>
              <option value="Kids">Kids</option>
              <option value="Adults">Adults</option>
              <option value="Old">Old</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Size</label>
            <select className="form-select" name="size" value={formData.size} onChange={handleChange} required>
              <option value="">Select Size</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Category</label>
            <select className="form-select" name="category" value={formData.category} onChange={handleChange} required>
              <option value="">Select Category</option>
              <option value="Formal">Formal</option>
              <option value="Casual">Casual</option>
              <option value="Fashion">Fashion</option>
              <option value="Party">Party</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Stock</label>
            <input type="number" className="form-control" name="stock" value={formData.stock} onChange={handleChange} required />
          </div>

        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-primary px-4">Add Brand</button>
        </div>
      </form>
    </div>
  );
}

export default Sellcommo;
