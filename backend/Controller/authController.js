const jwt=require('jsonwebtoken');
const userDetailsModel=require('../Model/userdetails.js');
const doctorDetailsModel=require('../Model/docterdetails.js');
const adminDetailsModel=require('../Model/admindetails.js');

const login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:"please fill all the fields"})
    }

   let user=await userDetailsModel.findOne({email:email});


    if(!user){
        user=await doctorDetailsModel.findOne({email:email});
    }
    if(!user){
        user=await adminDetailsModel.findOne({email:email});
    }
    if(!user){  
        return res.status(400).json({message:"User not found"});
    }

   if(user.password !== password){
        return res.status(400).json({message:"Invalid credentials"});
   }

   const token=jwt.sign({id:user._id,role:user.role,name:user.name},'your_secret_key',{expiresIn:'1h'});

   return res.status(200).json({
    message:"Login successful",
    token:token,
    role:user.role,
    name:user.name
   });

}

const register=async(req,res)=>{
    const {name,email,password}=req.body;


    const existingUser=await userDetailsModel.findOne({email:email});
    const existingDoctor=await doctorDetailsModel.findOne({email:email});
    const existingAdmin=await adminDetailsModel.findOne({email:email});
    if(existingUser || existingDoctor || existingAdmin){   
        return res.status(400).json({message:"User already exists"});
    }


    if(!name || !email || !password){
        return res.status(400).json({message:"Please fill all the fields"});
    }

    const newUser=new userDetailsModel({name,email,password});
    await newUser.save();

    return res.status(200).json({message:"Registration successfull"});
}


module.exports={login,register};