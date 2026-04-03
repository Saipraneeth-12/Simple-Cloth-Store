import React, { useState } from "react";
import "./clothes.css";
import Filter from "./Filter";
import { Outlet } from "react-router-dom";

function ClothRout() {
    const [showFilter, setShowFilter] = useState(false);

    return (
        <div>
            {/* Large Screen */}
            <div className="d-flex flex-column large-screen">
                <div className="filterr">
                    <Filter />
                </div>
                <Outlet />
            </div>

            {/* Mobile View */}
            <div className="mobile">
                <button className="filter-toggle" onClick={() => setShowFilter(!showFilter)}>
                    {showFilter ? "Hide Filters" : "Show Filters"}
                </button>

                {showFilter ? <Filter /> : <Outlet />}
            </div>
        </div>
    );
}

export default ClothRout;
