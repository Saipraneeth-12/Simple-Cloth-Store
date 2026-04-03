const exp=require('express')
const expressAsyncHandler=require('express-async-handler')
const adminApp=exp.Router()
const AdminOrUser = require('./AdminOrUser')
const adminModel = require('../ApiSchema/AdminModel')
const userModel = require("../ApiSchema/UserAuthorModel");
const WearTypeModel = require("../ApiSchema/BrandModel");

adminApp.use(exp.json())

adminApp.post('/admin',expressAsyncHandler(AdminOrUser))

adminApp.get('/admin',expressAsyncHandler(async(req,res)=>{
    let userObj=await adminModel.find({role:"Admin"})
    res.status(200).send({message:"Users",payload:userObj})
}))

adminApp.post("/admin/orders", expressAsyncHandler(async (req, res) => {
    try {
        const { email, productId, wearType, totalCost, address } = req.body;

        if (!email || !productId || !wearType || !totalCost || !address) {
            return res.status(400).json({ message: "❌ Missing required fields." });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "❌ User not found." });
        }

        const wearTypeData = await WearTypeModel.findOne({ wearType });
        if (!wearTypeData) {
            return res.status(404).json({ message: "❌ Wear type not found." });
        }

        // Find the product and ensure it has brandId
        const product = wearTypeData.brands.find((b) => b._id.toString() === productId);
        if (!product) {
            return res.status(404).json({ message: "❌ Product not found." });
        }

        // Find Admin using env variable
        const admin = await adminModel.findOne({ email: process.env.ADMIN_EMAIL });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found." });
        }

        // Add Order to Admin's Orders List
        const orderEntry = {
            userEmail: email,
            wearType,
            brandId: product._id,
            totalCost,
            address // Store as a string
        };

        admin.orders.push(orderEntry);
        await admin.save();

        res.status(200).json({ message: "✅ Order added to admin orders!", orderEntry });
    } catch (error) {
        console.error("❌ Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}));


adminApp.post("/admin/add",expressAsyncHandler( async (req, res) => {
    try {
      const { role, userName, email, password } = req.body;
  
      const existingAdmin = await adminModel.findOne({ email });
      if (existingAdmin) {
        return res.status(400).json({ message: "❌ Admin already exists." });
      }
  
      const newAdmin = new adminModel({ role, userName, email, password, orders: [] });
      await newAdmin.save();
  
      res.status(201).json({ message: "✅ Admin account created successfully." });
    } catch (error) {
      console.error("❌ Error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }));
  
  adminApp.get("/admin/:email", expressAsyncHandler(async (req, res) => {
    try {
      const admin = await adminModel.findOne({ email: req.params.email });
      if (!admin) return res.status(404).json({ message: "Admin Not Found" });
      res.json({ user: admin });
    } catch (err) {
      res.status(500).json({ message: "Server Error", error: err.message });
    }
  }));

adminApp.delete("/admin/:email", expressAsyncHandler(async (req, res) => {
    try {
        const deletedAdmin = await adminModel.findOneAndDelete({ email: req.params.email });
        if (!deletedAdmin) {
            return res.status(404).json({ message: "Admin Not Found" });
        }
        res.json({ message: "Admin Deleted Successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}));


module.exports=adminApp;
