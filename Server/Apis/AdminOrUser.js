const adminModel=require("../ApiSchema/AdminModel")
const bcryptjs = require("bcryptjs");

async function AdminOrUser(req, res) {
    const userObj = req.body;
    
    if (!userObj.password) {
        return res.status(400).send({ message: "Password is required" }); 
    }

    const userInDb = await adminModel.findOne({ email: userObj.email });

    if (userInDb) {
        return res.status(200).send({ message: "User Already Exists", payload: userInDb });
    }

    let newUser = new adminModel(userObj);

    try {
        const salt = await bcryptjs.genSalt(10);
        newUser.password = await bcryptjs.hash(userObj.password, salt); // 
        let newUserDoc = await newUser.save();
        res.status(201).send({ message: "User Added", payload: newUserDoc });
    } catch (error) {
        console.error("Error hashing password:", error);
        res.status(500).send({ message: "Internal Server Error" });
    }
}

module.exports = AdminOrUser;
