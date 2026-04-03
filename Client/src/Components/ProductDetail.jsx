import React, { useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { loginUserContext } from '../Context/UserLoginContext'
import { useAuth, useUser } from '@clerk/clerk-react'
import axios from 'axios'
import { API_BASE_URL } from '../constants/api'

function ProductDetail() {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, setCurrentUser } = useContext(loginUserContext)
  const { getToken } = useAuth()
  const { user } = useUser()

  const product = location.state?.product

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <p>No product selected.</p>
        <button className="btn btn-primary" onClick={() => navigate('/store/clothes')}>
          Browse Products
        </button>
      </div>
    )
  }

  const isInCart = currentUser?.cart?.some(item => item.productId === product._id)

  const addToCart = async () => {
    if (!user) {
      navigate('/store/signup')
      return
    }
    try {
      const token = await getToken()
      const email = user.primaryEmailAddress.emailAddress
      const response = await axios.post(
        `${API_BASE_URL}/user-Api/user/cart`,
        { productId: product._id, wearType: product.wearType, email },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (response.data?.cart) {
        setCurrentUser(prev => ({ ...prev, cart: response.data.cart }))
      }
    } catch (error) {
      console.error('Error adding to cart:', error.response?.data || error.message)
    }
  }

  return (
    <div className="container mt-5">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <div className="row">
        <div className="col-md-5">
          <img
            src={product.brandImg || '/default-image.jpg'}
            alt={product.brand}
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-7">
          <h2>{product.brand}</h2>
          <p><strong>Price:</strong> ${product.price}</p>
          <p><strong>Size:</strong> {product.size}</p>
          <p><strong>Gender:</strong> {product.gender}</p>
          <p><strong>Age Group:</strong> {product.ageGroup}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Stock:</strong> {product.stock}</p>
          {product.review?.length > 0 && (
            <div>
              <h5>Reviews</h5>
              {product.review.map((r, i) => (
                <div key={i} className="border rounded p-2 mb-2">
                  <strong>{r.nameOfUser}</strong> — {'⭐'.repeat(r.rating)}
                </div>
              ))}
            </div>
          )}
          <button
            className={`btn mt-3 ${isInCart ? 'btn-danger' : 'btn-primary'}`}
            onClick={addToCart}
            disabled={isInCart}
          >
            {isInCart ? 'Already in Cart' : 'Add to Cart'}
          </button>
          {!isInCart && (
            <button
              className="btn btn-success mt-3 ms-2"
              onClick={() => navigate('/store/bill', { state: { product } })}
            >
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
