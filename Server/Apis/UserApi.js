const express = require("express");
const userApp = express.Router();
const expressAsyncHandler = require("express-async-handler");
const mongoose = require("mongoose");
const userModel = require("../ApiSchema/UserAuthorModel");
const WearTypeModel = require("../ApiSchema/BrandModel");
const UserOrAdmin=require('./UserOrAdmin')
const { requireAuth, clerkMiddleware } = require('@clerk/express');

userApp.use(clerkMiddleware());
userApp.use(express.json());

userApp.post("/user/cart", expressAsyncHandler(async (req, res) => {
    try {
        const { wearType, productId, email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "❌ Email is required." });
        }

        if (!wearType) {
            return res.status(400).json({ message: "❌ wearType is required." }); // ✅ Fix
        }

        if (!productId) {
            return res.status(400).json({ message: "❌ productId is required." });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: `❌ User with email ${email} not found.` });
        }

        if (user.cart.some(item => item.productId.toString() === productId && item.wearType === wearType)) {
            return res.status(400).json({ message: "❌ Product already in cart." });
        }

        user.cart.push({ wearType, productId, orderStatus: "pending" });
        await user.save();

        res.status(201).json({ message: "✅ Product added to cart.", cart: user.cart });
    } catch (error) {
        res.status(500).json({ message: `❌ Error: ${error.message}` });
    }
}));

userApp.post("/user/history",expressAsyncHandler(async (req, res) => {
      try {
        const { email, productId, wearType,totalCost,orderStatus } = req.body;
  
        if (!email || !productId || !wearType) {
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
  
        const product = wearTypeData.brands.find((b) => b._id.toString() === productId);
        if (!product) {
          return res.status(404).json({ message: "❌ Product not found." });
        }
  
        const adminId = product.adminId;
  
        // Check if the item is in the user's cart
        const cartItemIndex = user.cart.findIndex(
          (item) => item.productId.toString() === productId && item.wearType === wearType
        );
  
        if (cartItemIndex === -1) {
          return res.status(400).json({ message: "❌ Item not found in cart." });
        }
  
        // Remove item from cart
        user.cart.splice(cartItemIndex, 1);
  
        // Prepare order history entry
        const orderEntry = {
          wearType,
          productId,
          orderStatus,
          totalCost,
          deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Estimated delivery in 7 days
        };
  
        // Push order to history
        user.history.push(orderEntry);
  
        // Save the updated user data
        await user.save();
  
        res.status(200).json({
          message: "✅ Order moved to history!",
          history: orderEntry,
          adminId: adminId,
        });
      } catch (error) {
        console.error("❌ Error:", error);
        res.status(500).json({ message: "Internal server error" });
      }
    })
  );


userApp.put(
    "/user/cart/update",
    expressAsyncHandler(async (req, res) => {
        try {
            const { email, productId, wearType, orderState } = req.body;

            if (!email || !productId || !wearType) {
                return res.status(400).json({ message: "❌ Missing required fields." });
            }

            // 🔹 Find User
            const user = await userModel.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: "❌ User not found." });
            }

            // 🔹 Convert productId to ObjectId
            const objectId = new mongoose.Types.ObjectId(productId);

            // 🔹 Find item in the cart
            const cartItem = user.cart.find(
                (item) => item.productId.equals(objectId) && item.wearType === wearType
            );

            if (!cartItem) {
                return res.status(404).json({ message: "❌ Item not found in cart." });
            }

            // 🔹 Update Order Status
            cartItem.orderStatus = orderState;
            await user.save();

            res.status(200).json({ message: "✅ Order status updated.", cart: user.cart });
        } catch (error) {
            res.status(500).json({ message: `❌ Error: ${error.message}` });
        }
    })
);


userApp.get("/user/cart",
    expressAsyncHandler(async (req, res) => {
        try {
            const email = req.query.email; // Get email from query params

            if (!email) {
                return res.status(400).json({ message: "❌ Email is required." });
            }

            const user = await userModel.findOne({ email }).populate({
                path: "cart.productId",
                select: "brand brandImg price size gender ageGroup stock",
            });

            if (!user) {
                return res.status(404).json({ message: `❌ User with email ${email} not found.` });
            }

            res.status(200).json({ message: "✅ User cart retrieved.", cart: user.cart });
        } catch (error) {
            res.status(500).json({ message: `❌ Error: ${error.message}` });
        }
    })
);


/** 
 * ✅ Remove Item from Cart 
 */
userApp.delete(
    "/user/cart",// 🔒 Secure route
    expressAsyncHandler(async (req, res) => {
        try {
            const { wearType, productId, email } = req.query; // ✅ Change to req.query

            if (!email) {
                return res.status(400).json({ message: "❌ Email is required." });
            }

            const user = await userModel.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: `❌ User with email ${email} not found.` });
            }

            // ✅ Remove based on both `productId` and `wearType`
            user.cart = user.cart.filter(
                item => !(item.productId.toString() === productId && item.wearType === wearType)
            );
            await user.save();

            res.status(200).json({ message: "✅ Product removed from cart.", cart: user.cart });
        } catch (error) {
            res.status(500).json({ message: `❌ Error: ${error.message}` });
        }
    })
);

userApp.post('/user',expressAsyncHandler(UserOrAdmin))

userApp.delete("/user/:email", expressAsyncHandler(async (req, res) => {
    try {
      const { email } = req.params;
      const deletedUser = await userModel.findOneAndDelete({ email });
  
      if (!deletedUser) {
        return res.status(404).json({ message: "❌ User not found." });
      }
  
      res.status(200).json({ message: " User deleted successfully." });
    } catch (error) {
      console.error("❌ Error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }));
  
userApp.get("/user/:email", expressAsyncHandler(async (req, res) => {
    try {
      const { email } = req.params;
      const user = await userModel.findOne({ email });
  
      if (!user) {
        return res.status(404).json({ message: "❌ User not found." });
      }
  
      res.status(200).json({ user });
    } catch (error) {
      console.error("❌ Error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }));
  


userApp.get('/user',expressAsyncHandler(async(req,res)=>{
    let userObj=await userModel.find({role:"Customer"})
    res.status(200).send({message:"Users",payload:userObj})
}))
 
userApp.get('/unauthorized',(req,res)=>{
    res.send({message:"Unauthorized request ... plz login"})
})


module.exports = userApp;
