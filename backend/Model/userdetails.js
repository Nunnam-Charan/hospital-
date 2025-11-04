const mongoose = require('mongoose');

const userDetails=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:"Customer"
    }
})

const userDetailsModel=mongoose.model('userDetails',userDetails);
module.exports=userDetailsModel;
