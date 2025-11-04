const express = require('express');
const mongoose = require('mongoose');


const doctorDetails=new mongoose.Schema({
    name:{ 
        type:String,
        required:true
    },
    specification:{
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
    phone:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:"Doctor"
    }
});
const doctorDetailsModel=mongoose.model('doctorDetails',doctorDetails);
module.exports=doctorDetailsModel;