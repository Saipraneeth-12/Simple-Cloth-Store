import React, { useState, useEffect } from "react";
import "./address.css";
import { useNavigate } from "react-router-dom";

function Address() {
    const navigate = useNavigate();

    const [address, setAddress] = useState({
        fullName: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "",
    });

    // Load address from localStorage on component mount
    useEffect(() => {
        const savedAddress = localStorage.getItem("userAddress");
        if (savedAddress) {
            setAddress(JSON.parse(savedAddress));
        }
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    // Save to localStorage and navigate to profile
    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem("userAddress", JSON.stringify(address));
        alert("Address saved successfully!");

        // Navigate to user profile after saving
        navigate(`/store/user-profile/${address.fullName}`);
    };

    return (
        <div className="address-container">
            <h2>Shipping Address</h2>
            <form className="address-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Full Name:</label>
                    <input
                        type="text"
                        name="fullName"
                        value={address.fullName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Phone Number:</label>
                    <input
                        type="tel"
                        name="phone"
                        value={address.phone}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Street Address:</label>
                    <input
                        type="text"
                        name="street"
                        value={address.street}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>City:</label>
                    <input
                        type="text"
                        name="city"
                        value={address.city}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>State:</label>
                    <input
                        type="text"
                        name="state"
                        value={address.state}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>ZIP Code:</label>
                    <input
                        type="text"
                        name="zip"
                        value={address.zip}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Country:</label>
                    <input
                        type="text"
                        name="country"
                        value={address.country}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="save-btn">
                    Save Address
                </button>
            </form>
        </div>
    );
}

export default Address;
