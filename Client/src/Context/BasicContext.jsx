import React, { createContext, useState } from 'react'
export const basicUserContext=createContext()
function BasicContext({children}) {
    const [searchOn,setSearchOn]=useState(false)
    const [inputValue,setInputValue]=useState('')
    const [filteredSuggestions,setFilteredSuggestions]=useState([])
    const [holder,setHolder]=useState('Search' )
    
  return (
    <basicUserContext.Provider 
    value={{searchOn,setInputValue,setSearchOn,inputValue,filteredSuggestions,setFilteredSuggestions,holder,setHolder}}>
        {children}
    </basicUserContext.Provider>
  )
}

export default BasicContext