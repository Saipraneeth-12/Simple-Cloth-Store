const mongoose=require('mongoose')

const cartSchema = new mongoose.Schema({
    wearType:{
      type:String,
      required:true  
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'brand',
        required: true
    },
    orderStatus: {
        type: String,
        enum: ['pending', 'shipped', 'delivered', 'canceled','returned'],
        default: 'pending',
        required: true
    }
}, { strict: 'throw' });

const orderSchema=new mongoose.Schema({
    wearType:{
        type:String,
        required:true  
      },
      productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'brand',
          required: true
      },
      orderStatus: {
          type: String,
          enum: [ 'shipped', 'delivered', 'canceled','returned'],
          default: 'shipped',
          required: true
      },
      totalCost: {
        type: Number,
        required:true
      },
      deliveryDate:{
        type:Date
      }
})

const userSchema= new mongoose.Schema({
    role:{
        type:String,
        required:true,
        enum:['Customer','Admin']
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
    imgUrl:{
        type:String,
    },
    cart:[cartSchema],
    history:[orderSchema],
    searchHistory:[{type:String}]
},{'strict':'throw', timestamps: true})

const userModel=mongoose.model('user',userSchema)
module.exports=userModel