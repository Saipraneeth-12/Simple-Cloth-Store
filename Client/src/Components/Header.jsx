import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useClerk, useUser } from '@clerk/clerk-react';
import { loginUserContext } from '../Context/UserLoginContext';
import { FaShoppingCart } from 'react-icons/fa';
import './header.css';
import Search from './Search';
import { basicUserContext } from '../Context/BasicContext';

function Header() {
  const { signOut } = useClerk();
  const { currentUser, isMenu, setIsMenu, location, setLocation} = useContext(loginUserContext);
  const { searchOn, setSearchOn, filteredSuggestions,holder,setHolder,setInputValue } = useContext(basicUserContext);
  const { isSignedIn } = useUser();
  const [showDialog, setShowDialog] = useState(false);
  const [newLocation, setNewLocation] = useState('');
  const navigate = useNavigate();

  // navbar height
  const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 50;

  useEffect(() => {
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      setLocation(savedLocation);
    }
  }, [setLocation]);

  function menuicon() {
    setIsMenu(prev => !prev);
  }

  const handleLocationUpdate = () => {
    const pinCodePattern = /^[0-9]{6}$/;

    if (!pinCodePattern.test(newLocation)) {
      alert("Please enter a valid 6-digit pincode.");
      return;
    }

    setLocation(newLocation);
    localStorage.setItem('userLocation', newLocation);
    setShowDialog(false);
  };

  function handleFunc(x) {
    console.log(x);
    setSearchOn(false)
    setHolder('Search')
    setInputValue(x)
    navigate('/store/clothes',{state:{selectedItem:x}});
  }

  return (
    <div className="navbar navbar-expand-lg w-100 mt-0">
      <div className="d-flex justify-content-between px-3 w-100 flex-wrap nextbar">
        <div className="d-flex justify-content-between align-items-center">
          <img
            src="https://tse4.mm.bing.net/th?id=OIP.9iAQnPCcGZ50_1zcaGCWCAHaHQ&pid=Api&P=0&h=180"
            style={{ width: '25px', height: '25px', borderRadius: '50%', marginRight: '10px' }}
            alt="Brand Logo"
          />
          <h3 style={{ marginRight: '20px', fontSize: '2.3rem' }}>OneStep</h3>
          <button className="location-btn" onClick={() => setShowDialog(true)}>
            <div style={{ fontSize: '0.8rem', color: 'gray' }}>Delivering to</div>
            <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>{location || "Set Location"}</div>
          </button>
        </div>

        <div className="d-flex justify-content-center align-items-center gap-2 set">
          <Search />
          <div className="box1">
            <ul className="navbar-nav align-items-center text-decoration-none d-flex flex-wrap justify-content-around gap-4">
              <li className="nav-item">
                <Link to="/store/home" className="text-decoration-none" style={{ color: 'black', fontSize: '1.2rem' }}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/store/user-profile/:email" className="text-decoration-none" style={{ color: 'black', fontSize: '1.2rem' }}>
                  Profile
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/store/cart" className="cart-icon d-flex align-items-center gap-1 text-decoration-none">
                  <FaShoppingCart size={25} style={{ color: 'black' }} />
                  <div className="text-decoration-none" style={{ color: 'black', fontSize: '1.2rem' }}>Cart</div>
                </Link>
              </li>
            </ul>
          </div>

          <div className="box2 my-auto">
            <button className="but my-auto" onClick={menuicon}>
              <div className="d-flex align-items-center menu">
                <div className="lo"></div>
                <div className="lo"></div>
                <div className="lo"></div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {showDialog && (
        <div className="location-dialog">
          <div className="dialog-content">
            <h4>Update Delivery Location</h4>
            <input
              type="text"
              placeholder="Enter new location"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              className="form-control"
            />
            <div className="dialog-buttons">
              <button className="btn btn-primary" onClick={handleLocationUpdate}>Save</button>
              <button className="btn btn-secondary" onClick={() => setShowDialog(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {searchOn && (
        <div className="search-container w-100" style={{ top: `${navbarHeight + 5}px` }}>
          <div className="search-box">
            {filteredSuggestions.map((item, index) => (
              <div key={index} className="search-item" onClick={() => handleFunc(item)}>
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;