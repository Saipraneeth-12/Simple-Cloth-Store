import React, { useContext, useState } from "react";
import "./seller.css";
import { loginUserContext } from "../Context/UserLoginContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useClerk } from "@clerk/clerk-react";
import { API_BASE_URL } from "../constants/api";

function Seller() {
  const [licenseImg, setLicenseImg] = useState(null);
  const { currentUser, setCurrentUser } = useContext(loginUserContext);
  const navigate = useNavigate();
  const { signOut } = useClerk();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLicenseImg(URL.createObjectURL(file)); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ Fix preventDefault issue

    if (!currentUser?.email) {
      console.error("No user email found.");
      return;
    }

    const email = currentUser.email; 
    console.log("email", email);

    try {
      // ✅ Step 1: Delete user
      const deleteResponse = await axios.delete(`${API_BASE_URL}/user-Api/user/${email}`);
      if (deleteResponse.status !== 200) {
        throw new Error("Failed to delete user");
      }
      console.log("User deleted");

      // ✅ Step 2: Clear localStorage
      localStorage.clear();

      // ✅ Step 3: Create admin account
      const adminResponse = await axios.post(`${API_BASE_URL}/admin-Api/admin`, {
        role: "Admin",
        userName: currentUser.userName,
        email: currentUser.email,
        password: currentUser.password,
        orders: [],
      });

      if (adminResponse.status !== 201 && adminResponse.status !== 200) {
        throw new Error("Failed to create admin account");
      }

      // ✅ Step 4: Sign out & Redirect
      await signOut();
      navigate("/store/signin");

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="seller-container mt-5">
      <h2 className="seller-title">Become a Seller</h2>
      <form onSubmit={handleSubmit} className="seller-form">
        <label className="seller-label">Upload Your Selling License</label>
        <div className="seller-image-preview">
          {licenseImg ? <img src={licenseImg} alt="License Preview" className="seller-image" /> : <p className="seller-placeholder">No Image Selected</p>}
        </div>
        <input type="file" accept="image/*" onChange={handleImageChange} className="seller-file-input" />
        <button type="submit" className="seller-submit-btn">Submit</button> {/* ✅ Removed onClick */}
      </form>
    </div>
  );
}

export default Seller;
