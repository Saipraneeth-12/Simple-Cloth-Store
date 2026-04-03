import React from 'react'
import { SignUp } from '@clerk/clerk-react'
import './sign.css'
function Signup() {
  return (
    <div className='d-flex justify-content-center align-items-center h-100 sign' style={{marginTop:'60px'}}>
      <SignUp></SignUp>
    </div>
  )
}

export default Signup