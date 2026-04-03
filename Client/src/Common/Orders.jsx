import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";
import { loginUserContext } from "../Context/UserLoginContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./orders.css";
import { API_BASE_URL } from "../constants/api";

function Orders() {
    const { currentUser, setCurrentUser } = useContext(loginUserContext);
    const { getToken } = useAuth();
    const { user } = useUser();
    const [orderItems, setOrderItems] = useState([]);

    // Fetch user details by email and get order history
    useEffect(() => {
        const fetchUserOrders = async () => {
            if (!user?.primaryEmailAddress?.emailAddress) return;

            try {
                const response = await axios.get(`${API_BASE_URL}/user-Api/user/${user.primaryEmailAddress.emailAddress}`);
                const userData = response.data.user;

                if (!userData || !userData.history?.length) {
                    setOrderItems([]);
                    return;
                }

                setCurrentUser(userData); // Update global user state
                fetchOrderDetails(userData.history);
            } catch (error) {
                console.error("❌ Error fetching user data:", error);
            }
        };

        const fetchOrderDetails = async (history) => {
            try {
                const token = await getToken();
                const updatedOrders = await Promise.all(
                    history.map(async (item) => {
                        try {
                            const response = await axios.get(
                                `${API_BASE_URL}/brand-Api/brands/${item.wearType}/${item.productId}`,
                                { headers: { Authorization: `Bearer ${token}` } }
                            );
                            return { ...item, productDetails: response.data.payload };
                        } catch (error) {
                            console.error("Error fetching product details:", error);
                            return item;
                        }
                    })
                );
                setOrderItems(updatedOrders);
            } catch (error) {
                console.error("Failed to fetch order data:", error);
            }
        };

        fetchUserOrders();
    }, [user, getToken]);

    // Handle order cancellation
    const handleCancelOrder = (orderId) => {
        const updatedHistory = orderItems.filter(order => order._id !== orderId);
        setOrderItems(updatedHistory);
        setCurrentUser(prev => ({ ...prev, history: updatedHistory }));
    };

    if (!user) {
        return (
            <div className="container text-center mt-5">
                <h5 className="text-danger">🔒 Please sign in to view your orders.</h5>
            </div>
        );
    }

    if (!orderItems.length) {
        return (
            <div className="container text-center mt-5">
                <h5 className="text-warning">📦 No orders found.</h5>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <h2>📦 Your Orders</h2>
            <div className="row">
                {orderItems.map((item, index) => (
                    <div key={item._id || index} className="col-md-6 col-lg-4 mb-3">
                        <div className="card shadow-sm order-card">
                            <img
                                src={item.productDetails?.brandImg || "/default-image.jpg"}
                                className="card-img-top" 
                                alt={item.productDetails?.brand || "No Brand"}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{item.productDetails?.brand}</h5>
                                <p><strong>Wear Type:</strong> {item.wearType}</p>
                                <p><strong>Price:</strong> ${item.productDetails?.price || "N/A"}</p>
                                <p><strong>Extra Cost:</strong> ${item.totalCost-item.productDetails?.price|| 0}</p>
                                <p><strong>Total Cost:</strong> ${item.totalCost || "N/A"}</p>
                                <p><strong>Gender:</strong> {item.productDetails?.gender || "Unisex"}</p>
                                <p><strong>Age Group:</strong> {item.productDetails?.ageGroup || "N/A"}</p>
                                <p><strong>Category:</strong> {item.productDetails?.category || "N/A"}</p>
                                <p><strong>Delivery Date:</strong> {new Date(item.deliveryDate).toDateString()}</p>
                                <p>
                                    <strong>Order Status:</strong>
                                    <span className={`badge bg-${item.orderStatus === "shipped" ? "success" : "warning"} ms-2`}>
                                        {item.orderStatus}
                                    </span>
                                </p>
                                {item.orderStatus === "shipped" && (
                                    <button className="btn btn-danger w-100 mt-3" onClick={() => handleCancelOrder(item._id)}>
                                        Cancel Order
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Orders;
