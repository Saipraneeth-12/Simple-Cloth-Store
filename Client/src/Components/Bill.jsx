import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";
import "./bill.css";
import { API_BASE_URL } from "../constants/api";

const DELIVERY_CHARGE = 10;
const DISCOUNT_THRESHOLD = 120;
const DISCOUNT_RATE = 0.05;

function Bill() {
    const location = useLocation();
    const navigate = useNavigate();
    const { getToken } = useAuth();
    const { user } = useUser();
    const product = location.state?.product;

    const [address, setAddress] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const savedAddress = localStorage.getItem("userAddress");
        if (savedAddress) setAddress(JSON.parse(savedAddress));
    }, []);

    if (!product) {
        return (
            <div className="bill-container text-center">
                <p>No product selected.</p>
                <button className="btn btn-primary" onClick={() => navigate('/store/cart')}>
                    Back to Cart
                </button>
            </div>
        );
    }

    const discount = product.price > DISCOUNT_THRESHOLD ? DISCOUNT_RATE * product.price : 0;
    const totalCost = product.price - discount + DELIVERY_CHARGE;

    const placeOrder = async () => {
        if (!address) {
            navigate("/store/address", { state: { fromBill: true } });
            return;
        }
        setLoading(true);
        try {
            const token = await getToken();
            const email = user.primaryEmailAddress.emailAddress;
            const addressString = `${address.fullName}, ${address.street}, ${address.city}, ${address.state} - ${address.zip}, ${address.country}`;

            await axios.post(
                `${API_BASE_URL}/user-Api/user/history`,
                { productId: product._id, wearType: product.wearType, email, totalCost, orderStatus: "shipped" },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            await axios.post(
                `${API_BASE_URL}/admin-Api/admin/orders`,
                { productId: product._id, wearType: product.wearType, email, totalCost, address: addressString },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            navigate(`/store/user-profile/${email}`);
        } catch (error) {
            console.error("Error placing order:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bill-container">
            <h2>Order Summary</h2>
            <div className="bill-details">
                <p><strong>Product:</strong> {product?.brand || "Unknown"}</p>
                <p><strong>Price:</strong> ${product.price.toFixed(2)}</p>
                {discount > 0 && <p><strong>Discount (5%):</strong> -${discount.toFixed(2)}</p>}
                <p><strong>Delivery Charges:</strong> ${DELIVERY_CHARGE.toFixed(2)}</p>
                <hr />
                <h3>Total: ${totalCost.toFixed(2)}</h3>
            </div>

            <div className="address-section">
                {address ? (
                    <div>
                        <h3>Shipping Address</h3>
                        <p>{address.fullName}</p>
                        <p>{address.street}, {address.city}, {address.state} - {address.zip}</p>
                        <p>{address.country}</p>
                        <button
                            onClick={() => navigate("/store/address", { state: { fromBill: true } })}
                            className="edit-address-btn"
                        >
                            Edit Address
                        </button>
                    </div>
                ) : (
                    <button onClick={() => navigate("/store/address")} className="add-address-btn">
                        Add Address
                    </button>
                )}
            </div>

            <button className="order-btn" onClick={placeOrder} disabled={loading}>
                {loading ? "Placing Order..." : "Place Order"}
            </button>
        </div>
    );
}

export default Bill;
