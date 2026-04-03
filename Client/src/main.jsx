import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { SignedIn, SignedOut, useAuth } from '@clerk/clerk-react'

import RootLayout from './Components/RootLayout'
import AppLayout from './Components/AppLayout'
import RouterError from './Context/RouterError'
import UserLoginContext from './Context/UserLoginContext'
import BasicContext from './Context/BasicContext'

import FrontHome from './Components/FrontHome'
import Home from './Components/Home'
import Menu from './Components/Menu'
import Cart from './Components/Cart'
import Clothes from './Components/Clothes'
import ProductDetail from './Components/ProductDetail'
import Cards from './Components/Cards'
import Bill from './Components/Bill'

import Signin from './Common/Signin'
import Signup from './Common/Signup'
import UserProfile from './Common/UserProfile'
import Address from './Common/Address'
import Orders from './Common/Orders'
import Seller from './Common/Seller'
import CustomerOrders from './Common/CustomerOrders'
import AddProduct from './Common/AddProduct'

const ProtectedRoute = ({ children }) => {
  const { isSignedIn } = useAuth()
  return isSignedIn ? children : <Navigate to="/" replace />
}

const browserRouter = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouterError />,
    children: [
      {
        path: '',
        element: (
          <>
            <SignedOut>
              <FrontHome />
            </SignedOut>
            <SignedIn>
              <Navigate to="/store/home" replace />
            </SignedIn>
          </>
        ),
      },
      {
        path: 'store',
        element: <AppLayout />,
        children: [
          { path: '', element: <Navigate to="home" /> },
          { path: 'home', element: <Home /> },
          { path: 'signin', element: <Signin /> },
          { path: 'signup', element: <Signup /> },
          { path: 'user-profile/:email', element: <UserProfile /> },
          { path: 'menu', element: <Menu /> },
          { path: 'cart', element: <Cart /> },
          {
            path: 'clothes',
            element: <Clothes />,
            children: [{ path: 'card', element: <Cards /> }],
          },
          { path: 'product/:id', element: <ProductDetail /> },
          { path: 'address', element: <Address /> },
          { path: 'bill', element: <Bill /> },
          { path: 'orders', element: <Orders /> },
          { path: 'seller', element: <Seller /> },
          { path: 'customer-orders', element: <CustomerOrders /> },
          { path: 'add-product', element: <AddProduct /> },
        ],
      },
    ],
  },
], {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  },
})

createRoot(document.getElementById('root')).render(
  <UserLoginContext>
    <BasicContext>
      <StrictMode>
        <RouterProvider router={browserRouter} />
      </StrictMode>
    </BasicContext>
  </UserLoginContext>
)
