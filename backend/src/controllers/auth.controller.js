import User from "../models/user.model.js"
import bcrypt, { genSalt } from "bcryptjs"
export const signup=async (req,res)=>{
    const {fullName,email,password}=res.body
    try{
       //hash pwd ->bcrypt
       if(password.length<6){
        res.status(400).json({
            message:"password must be atleast 6 characters",
        });
       }
       const user=await User.findOne({email});
       if(user) return res.status(400).json({message:"Email already exist"});
       const salt=bcrypt.genSalt(10);
       const hashedPassword=await bcrypt.hash(password,salt);
       const newUser=new User({
        fullname:fullname,
        email:email,
        password:hashedPassword
       })
    }
    catch(error){

    }
}

export const login=(req,res)=>{
    res.send("Login sucessfull");
}

export const logout=(req,res)=>{
res.send("Logout sucessfull");
}