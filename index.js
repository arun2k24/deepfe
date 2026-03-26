import express from express;
import mongoose, { Mongoose } from "mongoose";
import cors from cors;
import dotenv from dotenv;


const app = express();

const mongoConnect = async (req,res)=>{
    try{
await Mongoose.connect(process.env.Mongo)
console.log("Database connected")
    }catch{
console.log("Database connection failed")
    }
}

app.use(express.json())

app.listen(process.env.Port,()=>{
    mongoConnect(),
    console.log("server running successfully")
}

)