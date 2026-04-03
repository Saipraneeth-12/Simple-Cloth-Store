import React, { useEffect, useState } from 'react'
import {createContext,useContext} from 'react'
export const loginUserContext=createContext();

function UserLoginContext({children}) {
  
  let [currentUser,setCurrentUser]=useState({
    role:'',
    userName:'',
    email:'',
    password:'',
    cart:[],
    history:[],
    searchHistory:[]
  })
  const [isMenu,setIsMenu]=useState(false)
  const [location,setLocation]=useState("Update")
  
  useEffect(()=>{
    const userInStorage=localStorage.getItem('currentuser')
    const loc=localStorage.getItem('userlocation')
    if(userInStorage){
      setCurrentUser(JSON.parse(userInStorage))
    }
    if(loc){
      setLocation(loc)
    }
  },[])   

  return (
    <loginUserContext.Provider value={{currentUser,setCurrentUser,isMenu,setIsMenu,location,setLocation}}>
      {children}
    </loginUserContext.Provider>
  )
}

export default UserLoginContext