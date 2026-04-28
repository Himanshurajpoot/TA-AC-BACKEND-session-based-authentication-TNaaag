import mongoose from "mongoose";
import dotenv from "dotenv"


dotenv.config()

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost/user_register"

export default async function connectDB() {
    try{
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully!");
    }catch(err){
        console.error("Error connecting to MongoDB:" ,err.message)
        process.exit(1)
    }
    
}