import React, { useContext, useState,useEffect } from 'react'
import { FaSearch, FaShoppingCart} from 'react-icons/fa'
import { basicUserContext } from '../Context/BasicContext';
import { useNavigate } from 'react-router-dom';
import './home.css'
function Search() {
    const {searchOn,setSearchOn,inputValue,setInputValue,filteredSuggestions,setFilteredSuggestions,holder,setHolder}=useContext(basicUserContext)
    const [hovered, setHovered] = useState(false);
    const navigate=useNavigate()
    
    const suggestionsList = [
        "Shirts for men",
        "Shirts for women",
        "Shirts for kids",
        "Skirts for girls",
        "Pants for boys",
        "Pants for girls",
        "Formals for men",
        "Formals for women",
        "Casuals for men",
        "Casuals for women",
        "Tops for girls",
        "Kurta for men",
        "Kurta for women",
        "Jeans for men",
        "Jeans for women",
        "Jackets for men",
        "Jackets for women",
        "Sweaters for men",
        "Sweaters for women",
        "Hoodies for men",
        "Hoodies for women",
        "Shorts for men",
        "Shorts for women",
        "Track pants for men",
        "Track pants for women",
        "Blazers for men",
        "Blazers for women",
        "Suits for men",
        "Dresses for women",
        "Lehenga for women",
        "Sarees for women",
        "Trousers for men",
        "Trousers for women",
        "T-shirts for men",
        "T-shirts for women",
        "Sportswear for men",
        "Sportswear for women",
        "Sweatpants for men",
        "Sweatpants for women",
        "Cargo pants for men",
        "Cargo pants for women",
        "Ethnic wear for men",
        "Ethnic wear for women",
        "Wedding outfits for men",
        "Wedding outfits for women",
        "Denim jackets for men",
        "Denim jackets for women",
        "Party dresses for women",
        "Winter coats for men",
        "Winter coats for women",
        "Kurti sets for women",
        "Anarkali suits for women",
        "Sherwani for men",
        "Cardigans for men",
        "Cardigans for women",
        "Leggings for women",
        "Palazzo pants for women",
        "Overcoats for men",
        "Overcoats for women",
        "Puffer jackets for men",
        "Puffer jackets for women",
        "Tank tops for men",
        "Tank tops for women",
        "Jumpsuits for women",
        "Dungarees for women"
    ];   
    useEffect(() => {
        if (!searchOn) {
            setHolder('Search');
        }
    }, [searchOn, setHolder]);
    
    function searchHandler(event) {
        const value = event.target.value;
        setInputValue(value);
    
        if (value.trim() !== '') {
            setSearchOn(true);
            document.body.classList.add("no-scroll"); // Prevent scrolling
        } else {
            setSearchOn(false);
            setHolder('Search')
            document.body.classList.remove("no-scroll"); // Restore scrolling
        }
    
        setFilteredSuggestions(
            suggestionsList
                .filter(item => item.toLowerCase().includes(value.toLowerCase()))
                .slice(0, 6)
        );
    }
    
    function searchHandled(){
        const value=inputValue.trim()
        if (value!==''){
            navigate('/store/clothes',{state:{selectedItem:value}})
        }
        setSearchOn(false)
        setHolder('Search')
    }
    
  return (
    <div>
        <div className='d-flex flex-grow-1 align-items-center me-1' style={{backgroundColor:''}} >
            <input type="text" placeholder={holder}
            value={inputValue} className='searc form-control' 
            style={{ borderRadius: '2px',marginRight:'2px' }} 
            onChange={searchHandler}
             />        
            {/* .................................................. Search ...............................................*/}        
            <button  className='fasearch' 
                style={{border: hovered ? '1px solid black' : 'none',backgroundColor:'white',transition: 'border 0.3s ease-in-out' }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onClick={searchHandled}
            >
                <FaSearch size={25} style={{ color: 'red',padding:'5px',height:'35px'}}/>
            </button>
        </div>
        
    </div>
  )
}

export default Search