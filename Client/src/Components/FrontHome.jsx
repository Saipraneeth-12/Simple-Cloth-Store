import React from 'react';
import './fronthome.css';
import { Link, useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

function FrontHome() {
  const navigate=useNavigate()

  const handleClick = (e) => {
    console.log("Visiting Store")
    e.preventDefault(); 
    setTimeout(() => {
      navigate('/store'); 
    }, 500);
  };
  return (
    <div className='front'>
      <div className='header-container'>
        <h1 className='head'>OneStep</h1>
        <button className='btn btn-primary' onClick={handleClick}>Visit Store</button>
      </div>
      <div className='headline'>
        <h3>Discover the latest trends in fashion – shop stylish and affordable clothing for every occasion!</h3>
        <h3>Upgrade your wardrobe with our exclusive collection of trendy and timeless outfits.</h3>
      </div>

      <div className='categories-container'>
        <div className='category'>
          <h3>Wedding</h3>
          <p>Explore our elegant collection of wedding attire, perfect for brides, grooms, and guests. From classic gowns to modern suits, find the ideal outfit for your special day.</p>
        </div>
        <div className='category'>
          <h3>Party</h3>
          <p>Discover our range of party wear designed to make you stand out at any celebration. Choose from dazzling dresses, sharp suits, and chic accessories to complete your look.</p>
        </div>
        <div className='category'>
          <h3>Casual</h3>
          <p>Browse our casual collection for comfortable yet stylish clothing suitable for everyday wear. Find trendy tops, relaxed jeans, and versatile pieces to enhance your wardrobe.</p>
        </div>
        <div className='category'>
          <h3>Fashionism</h3>
          <p>Stay ahead of the trends with our fashion-forward selections. Embrace the latest styles and make a statement with unique pieces that reflect your personal flair.</p>
        </div>
      </div>
    </div>
  );
}

export default FrontHome;
