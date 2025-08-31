import User from "../models/user.model.js"
import bcrypt, { genSalt } from "bcryptjs"
import { generateToken } from "../lib/utils.js"
export const signup=async (req,res)=>{
    const {fullname,email,password}=req.body
    try{
       //hash pwd ->bcrypt
    //    if(fullname && email && password){
    //     return res.status(400).json({message:"All fields are required"});
    //    }
      if(!fullname || !email || !password){
        return res.status(400).json({message:"All fields are required"});
      }
       if(password.length<6){
        res.status(400).json({
            message:"password must be atleast 6 characters",
        });
       }
       const user=await User.findOne({email});
       if(user) return res.status(400).json({message:"Email already exist"});
       const salt= await bcrypt.genSalt(10);
       const hashedPassword=await bcrypt.hash(password,salt);
       const newUser=new User({
        fullname:fullname,
        email:email,
        password:hashedPassword
       })
       if(newUser){
        generateToken(newUser._id,res);
        await newUser.save();
        res.status(201).json({
            _id:newUser._id,
            fullname:newUser.fullname,
            email:newUser.email,
            profilePic:newUser.profilePic,
        })
       }
    }
    catch(error){
          console.log("Error in SignUp",error.message);
          res.status(500).json({message:"Internal Server Error"});
    }
}

export const login=async(req,res)=>{
    try{
    const {email,password} =req.body;
    if(!email|| !password){
        return res.status(400).json({message:"All fields are required"});
    }
    const newUser=await User.findOne({email});
    if(!newUser){
       return res.status(400).json({message:"Invalid credentials"});
    }
    const ispassword= await bcrypt.compare(password,newUser.password);
    if(!ispassword){
           return res.status(400).json({message:"Invalid credentials"});
    }
    generateToken(newUser._id,res);
    res.status(200).json({
        _id:newUser._id,
        fullname:newUser.fullname,
        email:newUser.email,
    });
}
catch(error){
    return res.status(400).json({
        message:"Error in Login credentials"
    })
}
}

export const logout=(req,res)=>{
      try{
        res.cookie("jwt","",{maxAge:0})
        return res.status(200).json({message:"Logged out successfully"});
      }
      catch(error){
        return res.status(500).json({message:"Internal server error"})
      }
}