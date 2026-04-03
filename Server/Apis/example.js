const express = require('express');
const brandApp = express.Router();
const expressAsyncHandler = require('express-async-handler');
const WearTypeModel = require('../ApiSchema/BrandModel'); 
const { requireAuth, clerkMiddleware } = require('@clerk/express');
require('dotenv').config();

brandApp.use(express.json());
brandApp.use(clerkMiddleware());

// 🔹 Get all brands for a specific wearType
brandApp.get('/brands/:wearType',  expressAsyncHandler(async (req, res) => {
    const wear = req.params.wearType;
    const wearCategory = await WearTypeModel.findOne({ wearType: wear });

    if (!wearCategory) {
        return res.status(404).send({ message: "Wear type not found" });
    }

    res.send({ message: "Wear Type", payload: wearCategory });
}));

// 🔹 Create or Add Brands to a wearType
brandApp.post('/brands', expressAsyncHandler(async (req, res) => {
    const { wearType, brands } = req.body;

    // ✅ Ensure `brands` is an array
    if (!wearType || !Array.isArray(brands)) {
        return res.status(400).send({ message: "Invalid data format" });
    }

    // ✅ Validate each brand before inserting
    for (const brand of brands) {
        if (!brand.adminId || !brand.category) {
            return res.status(400).send({ message: "Each brand must have `adminId` and `category`" });
        }
    }

    let wearCategory = await WearTypeModel.findOne({ wearType });

    if (!wearCategory) {
        // ✅ Create new wearType if it doesn't exist
        wearCategory = new WearTypeModel({ wearType, brands });
    } else {
        // ✅ Add new brands to existing wearType
        wearCategory.brands.push(...brands);
        wearCategory.brands.sort((a, b) => a.brand.localeCompare(b.brand));
    }

    let savedWearType = await wearCategory.save();
    res.status(201).send({ message: "Brands added", payload: savedWearType });
}));

// 🔹 Get all wear types
brandApp.get('/brands', requireAuth({ signInUrl: 'unauthorized' }), expressAsyncHandler(async (req, res) => {
    const wearTypes = await WearTypeModel.find();
    res.send({ message: "All Wear Types", payload: wearTypes });
}));

module.exports = brandApp;
