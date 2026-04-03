const express = require('express');
const brandApp = express.Router();
const expressAsyncHandler = require('express-async-handler');
const WearTypeModel = require('../ApiSchema/BrandModel');
const { requireAuth, clerkMiddleware } = require('@clerk/express');
require('dotenv').config();

brandApp.use(clerkMiddleware());
brandApp.use(express.json());

brandApp.get('/brands/:wearType', expressAsyncHandler(async (req, res) => {
    const wearType = req.params.wearType;
    const brandObj = await WearTypeModel.find({ wearType });

    if (!brandObj.length) {
        return res.status(404).send({ message: "Wear type not found" });
    }

    res.send({ message: "Wear Type", payload: brandObj });
}));

brandApp.post('/brands/filter', expressAsyncHandler(async (req, res) => {
    try {
        const filters = req.body;
        
        if (!filters || Object.keys(filters).length === 0) {
            return res.status(400).json({ message: "No filters provided. At least one filter is required (e.g., wearType, gender, size, color)." });
        }

        let query = {};
        if (filters.wearType) {
            query.wearType = filters.wearType;
        }

        let brandFilters = {};
        Object.keys(filters).forEach(key => {
            if (key !== "wearType") {
                brandFilters[`brands.${key}`] = filters[key];
            }
        });

        console.log("📊 Filter Query:", query);
        console.log("📊 Brand Filters:", brandFilters);

        const results = await WearTypeModel.aggregate([
            { $match: query },
            { $unwind: "$brands" },
            { $match: brandFilters },
            { 
                $group: {
                    _id: "$wearType",
                    brands: { $push: "$brands" }
                }
            }
        ]);

        if (!results.length) {
            return res.status(404).json({ message: "No matching brands found for the specified filters." });
        }

        res.json(results);
    } catch (error) {
        console.error("❌ Filter API Error:", error);
        res.status(500).json({ message: error.message });
    }
}));

brandApp.post('/brands/add', expressAsyncHandler(async (req, res) => {
    const { wearType, brands } = req.body;
    if (!wearType || !Array.isArray(brands)) {
        return res.status(400).send({ message: "Invalid data format" });
    }

    let category = await WearTypeModel.findOne({ wearType });
    if (!category) {
        category = new WearTypeModel({ wearType, brands });
    } else {
        category.brands.push(...brands);
        category.brands.sort((a, b) => a.brand.localeCompare(b.brand));
    }

    const savedCategory = await category.save();
    res.status(201).send({ message: "Brand added", payload: savedCategory });
}));

brandApp.get('/brands/:wearType/:brandId',  expressAsyncHandler(async (req, res) => {
    const { wearType, brandId } = req.params;

    const wearTypeData = await WearTypeModel.findOne({ wearType });
    if (!wearTypeData) {
        return res.status(404).send({ message: "Wear type not found" });
    }

    const brand = wearTypeData.brands.find(b => b._id.toString() === brandId);
    if (!brand) {
        return res.status(404).send({ message: "Brand not found under this wear type" });
    }

    res.send({ message: "Brand details", payload: brand });
}));


brandApp.get('/unauthorized', (req, res) => {
    res.send({ message: "Unauthorized request ... please login" });
});

module.exports = brandApp;
