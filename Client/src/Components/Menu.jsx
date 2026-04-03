import { useClerk, useUser } from '@clerk/clerk-react'
import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUserContext } from '../Context/UserLoginContext'
import './menu.css'

function Menu() {
    const { currentUser } = useContext(loginUserContext)
    const { isSignedIn } = useUser()
    const { signOut } = useClerk()
    const navigate = useNavigate()

    const handleNavigate = (path) => {
        navigate(path)
    }

    return (
        <div className='main1 w-100'>
            <div className='main'>
                {isSignedIn ? (
                    <div className='msg'>
                        <h2>Hi, {currentUser.userName}</h2>
                        Shop now with many exciting offers
                    </div>
                ) : (
                    <div className='noSign'>
                        <div>
                            Hi!
                            <button className='button'>
                                <Link to="/store/signin" className='text-decoration-none' style={{ color: 'white' }}>Sign In</Link>
                            </button>
                        </div>
                        <div>
                            Create Account <Link to="/store/signup" className='text-decoration-none Link'>Sign Up</Link>
                        </div>
                    </div>
                )}
                <hr />
                <div className='ps-2 pb-3'>
                    <div className='h1 mb-2 account'>Your Account</div>
                    <div className="row">
                        <div className="col-6 col-sm-6 col-md-4 brand"><Link to="/store/user-profile/:email">Your Profile</Link></div>
                        <div className="col-6 col-sm-6 col-md-4 brand"><Link to="/store/orders">Your Orders</Link></div>
                        <div className="col-6 col-sm-6 col-md-4 brand"><Link to="/store/cart">Your Cart</Link></div>
                        <div className="col-6 col-sm-6 col-md-4 brand"><Link to="/store/seller">Get Seller Account</Link></div>
                    </div>
                </div>
                <hr />
                <div className='ms-2 mb-3'>
                    <div className='h1 mb-2'>Browse</div>
                    <div className="row">
                        <div className="col-6 col-sm-6 col-md-4 brand" onClick={() => handleNavigate('/store/clothes')} style={{ cursor: 'pointer' }}>Party Wear</div>
                        <div className="col-6 col-sm-6 col-md-4 brand" onClick={() => handleNavigate('/store/clothes')} style={{ cursor: 'pointer' }}>Formal Wear</div>
                        <div className="col-6 col-sm-6 col-md-4 brand" onClick={() => handleNavigate('/store/clothes')} style={{ cursor: 'pointer' }}>Casual Wear</div>
                        <div className="col-6 col-sm-6 col-md-4 brand" onClick={() => handleNavigate('/store/clothes')} style={{ cursor: 'pointer' }}>Shirts</div>
                        <div className="col-6 col-sm-6 col-md-4 brand" onClick={() => handleNavigate('/store/clothes')} style={{ cursor: 'pointer' }}>Pants</div>
                        <div className="col-6 col-sm-6 col-md-4 brand" onClick={() => handleNavigate('/store/clothes')} style={{ cursor: 'pointer' }}>T-Shirts</div>
                    </div>
                </div>
                <hr />
                {isSignedIn && (
                    <button className='d-block mx-auto buto' onClick={() => signOut()}>Sign Out</button>
                )}
            </div>
        </div>
    )
}

export default Menu
