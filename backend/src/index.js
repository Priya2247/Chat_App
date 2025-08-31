import express from 'express'
const app=express()
import authRoute from './routes/auth.route.js'
import { connectDB } from './lib/db.js';
import dotenv from 'dotenv'

dotenv.config()
app.use(express.json());

app.use('/api/auth',authRoute);

const PORT=process.env.PORT;
app.listen(PORT,()=>{
    console.log("Server started at port 5001");
    connectDB();
})