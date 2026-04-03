const userModel = require("../ApiSchema/UserAuthorModel");
const bcryptjs = require("bcryptjs");

async function UserOrAdmin(req, res) {
    const userObj = req.body;
    
    if (!userObj.password) {
        return res.status(400).send({ message: "Password is required" }); // 🔹 Prevent empty password errors
    }

    const userInDb = await userModel.findOne({ email: userObj.email });

    if (userInDb) {
        return res.status(200).send({ message: "User Already Exists", payload: userInDb });
    }

    let newUser = new userModel(userObj);

    try {
        const salt = await bcryptjs.genSalt(10);
        newUser.password = await bcryptjs.hash(userObj.password, salt); // 🔹 Ensure password is always defined
        let newUserDoc = await newUser.save();
        res.status(201).send({ message: "User Added", payload: newUserDoc });
    } catch (error) {
        console.error("Error hashing password:", error);
        res.status(500).send({ message: "Internal Server Error" });
    }
}

module.exports = UserOrAdmin;
