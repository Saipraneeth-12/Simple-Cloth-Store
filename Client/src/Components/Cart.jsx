import React, { useContext, useEffect, useState } from "react";
import { loginUserContext } from "../Context/UserLoginContext";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";
import "./cart.css";
import { useNavigate, Link } from "react-router-dom";
import { API_BASE_URL } from "../constants/api";

function Cart() {
    const { currentUser, setCurrentUser } = useContext(loginUserContext);
    const { getToken } = useAuth();
    const { user } = useUser();
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCartData = async () => {
            if (!currentUser?.cart?.length) {
                setCartItems([]);
                return;
            }
            try {
                const token = await getToken();
                const updatedCart = await Promise.all(
                    currentUser.cart.map(async (item) => {
                        try {
                            const response = await axios.get(
                                `${API_BASE_URL}/brand-Api/brands/${item.wearType}/${item.productId}`,
                                { headers: { Authorization: `Bearer ${token}` } }
                            );
                            return { ...item, ...(response.data.payload || {}), orderStatus: item.orderStatus };
                        } catch {
                            return item;
                        }
                    })
                );
                setCartItems(updatedCart.filter(item => item.orderStatus === "pending"));
            } catch (error) {
                console.error("Failed to fetch cart data:", error);
            }
        };
        fetchCartData();
    }, [currentUser, getToken]);

    const removeFromCart = async (productId, wearType) => {
        try {
            const token = await getToken();
            const email = user?.primaryEmailAddress?.emailAddress;
            if (!email) return;

            const response = await axios.delete(
                `${API_BASE_URL}/user-Api/user/cart?productId=${productId}&wearType=${encodeURIComponent(wearType)}&email=${encodeURIComponent(email)}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setCurrentUser(prev => ({ ...prev, cart: response.data.cart || [] }));
            setCartItems(response.data.cart || []);
        } catch (error) {
            console.error("Error removing from cart:", error);
        }
    };

    const goToCheckout = (product) => navigate('/store/bill', { state: { product } });

    if (!user) {
        return (
            <div className="cart-container empty-cart">
                <p>You need to sign in to view your cart.</p>
                <button className="signin-btn remove-btn bg-primary" onClick={() => navigate('/store/signin')}>
                    Sign In
                </button>
                <Link to="/store/signup" className="d-block mt-2">Don't have an account?</Link>
            </div>
        );
    }

    if (!cartItems.length) {
        return <div className="cart-container empty-cart">Your cart is empty.</div>;
    }

    return (
        <div className="cart-container">
            <h2>Your Shopping Cart</h2>
            <div className="cart-items">
                {cartItems.map((item, index) => (
                    <div key={item._id || index} className="cart-item">
                        <img
                            src={item.brandImg || "/default-image.jpg"}
                            alt={item.brand || "Product"}
                            className="cart-item-image"
                        />
                        <div className="cart-item-details">
                            <p><strong>Brand:</strong> {item.brand}</p>
                            <p><strong>Price:</strong> ${item.price || "N/A"}</p>
                            <p><strong>Size:</strong> {item.size || "N/A"}</p>
                            <p><strong>Gender:</strong> {item.gender || "Unisex"}</p>
                            <p><strong>Age Group:</strong> {item.ageGroup || "N/A"}</p>
                            <p><strong>Stock:</strong> {item.stock || "N/A"}</p>
                            <button className="remove-btn" onClick={() => removeFromCart(item._id, item.wearType)}>
                                Remove
                            </button>
                            <button className="remove-btn ms-3 bg-success" onClick={() => goToCheckout(item)}>
                                Order Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <h3>Total Items: {cartItems.length}</h3>
                <h3>Total Price: ${cartItems.reduce((acc, item) => acc + (item.price || 0), 0).toFixed(2)}</h3>
                <button className="checkout-btn" onClick={() => cartItems.length === 1 && goToCheckout(cartItems[0])}>
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
}

export default Cart;
