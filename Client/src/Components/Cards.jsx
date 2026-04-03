import React, { useContext } from "react";
import "./clothes.css";
import "./cards.css";
import { loginUserContext } from "../Context/UserLoginContext";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../constants/api";

function Cards({ items, wearType, dataError }) {
    const { currentUser, setCurrentUser } = useContext(loginUserContext);
    const { getToken } = useAuth();
    const { user } = useUser();
    const navigate = useNavigate();

    const isInCart = (productId) =>
        currentUser?.cart?.some(item => item.productId === productId);

    const addToCart = async (productId) => {
        if (!user) {
            if (window.confirm("You must sign in to add items to the cart. Click OK to sign up.")) {
                navigate("/store/signup");
            }
            return;
        }
        try {
            const token = await getToken();
            const email = user.primaryEmailAddress?.emailAddress;
            if (!email) return;

            const response = await axios.post(
                `${API_BASE_URL}/user-Api/user/cart`,
                { productId, wearType, email },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data?.cart) {
                setCurrentUser(prev => ({ ...prev, cart: response.data.cart }));
            }
        } catch (error) {
            console.error("Error adding to cart:", error.response?.data || error.message);
        }
    };

    const removeFromCart = async (productId) => {
        try {
            const token = await getToken();
            const email = user?.primaryEmailAddress?.emailAddress;
            if (!email) return;

            const response = await axios.delete(
                `${API_BASE_URL}/user-Api/user/cart?productId=${productId}&wearType=${encodeURIComponent(wearType)}&email=${encodeURIComponent(email)}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data?.cart) {
                setCurrentUser(prev => ({ ...prev, cart: response.data.cart }));
            }
        } catch (error) {
            console.error("Error removing from cart:", error.response?.data || error.message);
        }
    };

    const goToProductDetail = (product) => {
        navigate('/store/product/:id', { state: { product } });
    };

    if (dataError) {
        return (
            <div className="dataError text-center p-4">
                <p className="no-items mb-4">No items available.</p>
            </div>
        );
    }

    if (!items?.length) {
        return <p className="no-items">No items available.</p>;
    }

    return (
        <div className="clothes-list">
            {items.map((item, index) => (
                <div key={item._id || index} className="clothes-item">
                    <div>
                        <img
                            src={item.brandImg || "/default-image.jpg"}
                            alt={item.brand || "Product"}
                            onClick={() => goToProductDetail(item)}
                            style={{ cursor: 'pointer' }}
                        />
                        <p><strong>Brand:</strong> {item.brand}</p>
                        <p><strong>Price:</strong> ${item.price}</p>
                        <p><strong>Size:</strong> {item.size}</p>
                        <p><strong>Gender:</strong> {item.gender}</p>
                        <p><strong>Age Group:</strong> {item.ageGroup}</p>
                        <p><strong>Stock:</strong> {item.stock}</p>
                    </div>
                    {isInCart(item._id) ? (
                        <button className="removeCart" onClick={() => removeFromCart(item._id)}>
                            Remove from Cart
                        </button>
                    ) : (
                        <button className="addCart" onClick={() => addToCart(item._id)}>
                            Add to Cart
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Cards;
