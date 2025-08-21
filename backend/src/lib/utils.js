import jwt from "jsonwebtoken"
export default generateToken=(userId,res)=>{
const token=jwt.sign({userId},process.env.JWT_SECRETE,{expiresIn:"7d"});
res.cookie("jwt",token,{
    maxAge:7*24*60*60*1000,
    httpOnly:true,
})
}