const mongoose=require('mongoose')

const orderSchema=new mongoose.Schema({
    userEmail:{
        type:String,
        required:true
    },
    wearType:{
        type:String,
        required:true
    },
    brandId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'brand',
        required:true,
    },
    totalCost:{
        type:Number,
        required:true
    },
    address:{
        type:String,
        required:true
    }
})

const adminSchema=new mongoose.Schema({
    role:{
        type:String,
        required:true,
        enum:['Admin']
    },
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password:{
        type:String,
        required:true
    },
    orders:[orderSchema]
},{ timestamps: true })

const adminModel=mongoose.model('admin',adminSchema)
module.exports=adminModel;
