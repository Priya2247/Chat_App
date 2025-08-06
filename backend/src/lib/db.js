import mongoose from "mongoose"

export const connectDB=async()=>{
    try{
        
        const con=await mongoose.connect(process.env.MONGODB_URL)
        console.log(`Connection sucessfull ${con.connection.host}`);
    }
    catch(error){
     console.log("Error in the connection "+error);
    }
};