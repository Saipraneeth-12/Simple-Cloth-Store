import React from 'react'
import { useRouteError } from 'react-router-dom'
function RouterError() {
  const routeerr=useRouteError();
  return (
    <div className='d-flex justify-content-center align-items-center' 
    style={{width:'100%',backgroundColor:'black',height:'100vh'}}>
        <h1 style={{color:'white'}}>404! Error Occured</h1>
    </div>
  )
}

export default RouterError