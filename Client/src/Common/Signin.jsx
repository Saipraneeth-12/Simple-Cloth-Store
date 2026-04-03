import React from 'react'
import { SignIn } from '@clerk/clerk-react'

function Signin() {
  return (
    <div className='d-flex justify-content-center align-items-center h-100 sign' style={{marginTop:'80px'}}>
      <SignIn></SignIn>
    </div>
  )
}

export default Signin