const express = require("express");
const app = express();
require("dotenv").config();
const mongoose = require("mongoose");
const cors = require("cors");

const userApi = require('./Apis/UserApi');
const brandApi = require('./Apis/BrandApi');
const adminApi = require('./Apis/AdminApi');
const geminiRoute = require('./Apis/GeminiAi');

const url = process.env.URL;
const port = process.env.PORT || 5000;

if (!url) {
    console.error("Missing MongoDB URL. Set URL in .env");
    process.exit(1);
}

app.use(express.json());
app.use(cors());

app.use('/user-Api', userApi);
app.use('/brand-Api', brandApi);
app.use('/admin-Api', adminApi);
app.use('/gemini-api', geminiRoute);

// Global error handler (must be after routes)
app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    res.status(500).send({ message: err.message });
});

mongoose.connect(url)
    .then(() => {
        console.log("MongoDB connected successfully");
        app.listen(port, () => console.log(`Server running on port ${port}`));
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    });

module.exports = app;
