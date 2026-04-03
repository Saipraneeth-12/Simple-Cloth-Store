import React, { useContext, useState, useEffect, useCallback } from "react";
import { loginUserContext } from "../Context/UserLoginContext";
import Menu from "./Menu";
import { useLocation } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import "./clothes.css";
import Filter from "./Filter";
import Cards from "./Cards";
import { API_BASE_URL } from "../constants/api";

function Clothes() {
    const { isMenu } = useContext(loginUserContext);
    const location = useLocation();
    const [cloth, setCloth] = useState([]);
    const [error, setError] = useState("");
    const [dataError, setDataError] = useState("");
    const [loading, setLoading] = useState(false);
    const { getToken } = useAuth();
    const [showFilter, setShowFilter] = useState(false);
    const [wearTypes, setWearTypes] = useState("shirts");

    const fetchClothes = useCallback(async (query) => {
        setLoading(true);
        setCloth([]);
        setError("");
        setDataError("");

        // Auth check
        try {
            const token = await getToken();
            if (!token) throw new Error("No token");
        } catch {
            setError("Authentication failed.");
            setLoading(false);
            return;
        }

        // Get AI filters
        let filters = {};
        try {
            const res = await axios.post(`${API_BASE_URL}/gemini-api/process-input`, { query });
            if (res.data && typeof res.data.payload === "object") {
                filters = { ...res.data.payload };
                delete filters.category;

                if (filters.gender) {
                    const g = filters.gender.toLowerCase();
                    filters.gender = g === "male" ? "M" : (g === "female" || g === "w" || g === "woman") ? "F" : g[0].toUpperCase();
                }
                if (filters.wearType) {
                    filters.wearType = filters.wearType.toLowerCase();
                    setWearTypes(filters.wearType);
                }
            }
        } catch {
            // AI failed, fall through to default
        }

        if (!filters || Object.keys(filters).length === 0) {
            filters = { wearType: "shirts" };
        }

        // Fetch products
        try {
            const res = await axios.post(`${API_BASE_URL}/brand-Api/brands/filter`, filters);
            if (res.data?.length > 0) {
                setCloth(res.data.flatMap(item => item.brands));
            } else {
                setError("No matching items found.");
            }
        } catch (err) {
            setError(`Failed to fetch: ${err?.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    }, [getToken]);

    useEffect(() => {
        // Read query fresh from location at effect time
        const query = location.state?.selectedItem?.trim() || "Show me men's formal shirts";
        fetchClothes(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.key]);

    if (isMenu) return <Menu />;

    return (
        <div className="clothes-container">
            {/* Mobile */}
            <div className="mobile">
                <div className="d-flex justify-content-center gap-1">
                    <button className="filter-toggle" onClick={() => setShowFilter(!showFilter)}>
                        {showFilter ? "Hide Filters" : "Show Filters"}
                    </button>
                </div>
                {showFilter ? (
                    <div className="m-2">
                        <Filter setCloth={setCloth} showFilter={setShowFilter} setWearTypes={setWearTypes} setDataError={setDataError} />
                    </div>
                ) : (
                    <div className="d-flex flex-wrap">
                        <Cards items={cloth} wearType={wearTypes} dataError={dataError} />
                    </div>
                )}
            </div>

            {/* Desktop */}
            <div className="content">
                <div className="section me-1">
                    <Filter setCloth={setCloth} showFilter={setShowFilter} setWearTypes={setWearTypes} setDataError={setDataError} />
                </div>
                <div className="cards-container">
                    {loading ? (
                        <p className="p-5">⏳ Loading...</p>
                    ) : cloth.length > 0 ? (
                        <Cards items={cloth} wearType={wearTypes} dataError={dataError} />
                    ) : (
                        <p className="p-5">{error || "No items found"}</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Clothes;
