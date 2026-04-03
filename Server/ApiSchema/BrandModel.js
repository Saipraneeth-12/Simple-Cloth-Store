const mongoose = require('mongoose');

const userReviewSchema = new mongoose.Schema({
    nameOfUser: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    }
}, { timestamps: true });

const brandSchema = new mongoose.Schema({
    adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'admin',
        required: true
    },
    brandImg: {
        type: String
    },
    brand: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    gender:{
        type:String,
        enum:['M','F','U'],
        required:true
    },
    size: {
        type: String,
        required: true
    },
    ageGroup: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        lowercase: true
    },
    stock: {
        type: Number,
        required: true
    },
    review: [userReviewSchema],
}, { strict: "throw", timestamps: true });

const wearTypeSchema = new mongoose.Schema({
    wearType: {
        type: String,
        required: true,
        unique: true
    },
    brands: [brandSchema] 
}, { timestamps: true });

const WearTypeModel = mongoose.model('brand', wearTypeSchema);
module.exports = WearTypeModel;
