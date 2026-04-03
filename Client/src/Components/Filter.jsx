import React, { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../constants/api";

function Filter({ setCloth, showFilter, setWearTypes,setDataError }) { 
    // Load from sessionStorage or use defaults
    const getStoredFilters = () => {
        const storedFilters = sessionStorage.getItem("recentFilters");
        return storedFilters ? JSON.parse(storedFilters) : {
            wearType: "None",
            ageGroup: "None",
            gender: "None",
            category: "None"
        };
    };

    const [filters, setFilters] = useState(getStoredFilters);
    const [sortPrice, setSortPrice] = useState("None");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Save filters whenever they change
    useEffect(() => {
        sessionStorage.setItem("recentFilters", JSON.stringify(filters));
    }, [filters]);

    function handleFilterChange(event) {
        const { name, value } = event.target;
        setFilters((prevFilters) => ({
            ...prevFilters,
            [name]: value,
        }));
    }

    function handleSortChange(event) {
        setSortPrice(event.target.value);
    }

    async function applyFilters() {
        setLoading(true);
        setError("");
        setDataError("");

        const filteredData = Object.fromEntries(
            Object.entries(filters).filter(([_, value]) => value !== "None")
        );

        if (filteredData.wearType !== "None") {
            setWearTypes(filteredData.wearType);
        }

        console.log(filteredData)

        try {
            const res = await axios.post(`${API_BASE_URL}/brand-Api/brands/filter`, filteredData);

            let sortedCloth = res.data.flatMap((item) => item.brands);

            if (sortPrice === "highToLow") {
                sortedCloth.sort((a, b) => b.price - a.price);
            } else if (sortPrice === "lowToHigh") {
                sortedCloth.sort((a, b) => a.price - b.price);
            }

            setCloth(sortedCloth);
        } catch (error) {
            setError("Failed to fetch filtered results. Please try again.");
            setDataError("Please try again.")
            console.log("setDataError",setDataError)
        }

        setLoading(false);
        showFilter(false);
    }

    return (
        <div className="filter-form">
            <h3>Filter Clothes</h3>

            <label>Wear Type:</label>
            <select name="wearType" value={filters.wearType} onChange={handleFilterChange}>
                <option value="None">None</option>
                <option value="shirts">Shirts</option>
                <option value="pants">Pants</option>
                <option value="t-shirts">T-Shirts</option>
            </select>

            <label>Age Group:</label>
            <select name="ageGroup" value={filters.ageGroup} onChange={handleFilterChange}>
                <option value="None">None</option>
                <option value="Kids">Kids</option>
                <option value="Adult">Adult</option>
                <option value="Old">Old</option>
            </select>

            <label>Gender:</label>
            <select name="gender" value={filters.gender} onChange={handleFilterChange}>
                <option value="None">None</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="U">Unisex</option>
            </select>

            <label>Category:</label>
            <select name="category" value={filters.category} onChange={handleFilterChange}>
                <option value="None">None</option>
                <option value="Casual">Casual</option>
                <option value="Formal">Formal</option>
                <option value="Stylish">Stylish</option>
                <option value="Fashion">Fashion</option>
                <option value="Party">Party</option>
            </select>

            <label>Sort by Price:</label>
            <select name="sortPrice" value={sortPrice} onChange={handleSortChange}>
                <option value="None">None</option>
                <option value="lowToHigh">Low to High</option>
                <option value="highToLow">High to Low</option>
            </select>

            {error && <p className="error-message pt-1">{error}</p>}

            <button className="apply-button" onClick={applyFilters} disabled={loading}>
                {loading ? "Applying..." : "Apply Filters"}
            </button>
        </div>
    );
}

export default Filter;
