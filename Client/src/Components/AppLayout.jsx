import React, { useContext } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { basicUserContext } from '../Context/BasicContext'

function AppLayout() {
  const { searchOn } = useContext(basicUserContext)

  return (
    <div>
      <Header />
      <div style={{ minHeight: '90vh' }}>
        <div style={{ opacity: searchOn ? 0.5 : 1, transition: 'opacity 0.3s ease-in-out' }}>
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default AppLayout
