import React, { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUserContext } from "../Context/UserLoginContext";
import { SignOutButton, useUser,useClerk } from "@clerk/clerk-react";
import "./userprofile.css"; // Import the CSS file

function UserProfile() {
  const { currentUser,setCurrentUser } = useContext(loginUserContext);
  const { user } = useUser();
  const navigate = useNavigate();
  const { signOut } = useClerk();


  if (!user) {
    return (
      <div className="profile-container empty-profile">
        <p>🔒 You need to sign in to view your profile.</p>
        <button className="signin-btn" onClick={() => navigate("/store/signin")}>
          Sign In
        </button>
        <Link to="/store/signup" className="signup-link">
          Don't have an account? Sign up
        </Link>
      </div>
    );
  }

  const handleSignOut = async () => {
    console.log("signout called")
    try {
      await signOut();
      setCurrentUser(null)
      localStorage.clear();
      navigate('/')
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  return (
    <div className="profile-container">
      <h2>Hii! {currentUser.userName}</h2>
      <h2>Your Account</h2>
      <div className="profile-grid">
      {currentUser?.role === "Customer" && (
          <div className="profile-card" onClick={()=>navigate('/store/orders')}>
          <span className="emoji">📦</span>
          <h3>Your Orders</h3>
          <p>Track, return, or buy things again</p>
        </div>
        )}

        {currentUser?.role === "Admin" && (
          <div className="profile-card" onClick={()=>navigate('/store/add-product')}>
            <span className="emoji">💼</span>
            <h3>Add Products</h3>
            <p>List new items for sale</p>
          </div>
        )}
        

        <div className="profile-card">
          <span className="emoji">🔐</span>
          <h3>Login & Security</h3>
          <p>Edit login, name, and mobile number</p>
        </div>

        <div className="profile-card" onClick={()=>navigate('/store/address')}>
          <span className="emoji">📍</span>
          <h3>Your Addresses</h3>
          <p>Edit addresses for orders and gifts</p>
        </div>

        <div className="profile-card">
          <span className="emoji">💳</span>
          <h3>Payment Options</h3>
          <p>Edit or add payment methods</p>
        </div>

        <div className="profile-card">
          <span className="emoji">💰</span>
          <h3>OneStep Pay Balance</h3>
          <p>Add money to your balance</p>
        </div>

        {currentUser?.role === "Customer" && (
          <div className="profile-card" onClick={()=>navigate("/store/seller")}>
            <span className="emoji">🛍️</span>
            <h3>Get Seller Account</h3>
            <p>Start selling on our platform</p>
          </div>
        )}

        {currentUser?.role === "Admin" && (
          <div className="profile-card" onClick={()=>navigate('/store/customer-orders')}>
            <span className="emoji">📜</span>
            <h3>Customer Orders</h3>
            <p>Manage and track customer purchases</p>
          </div>
        )}
      </div>
      <button className="btn btn-primary mt-5" onClick={()=>handleSignOut()}>SignOut</button>
    </div>
  );
}

export default UserProfile;
