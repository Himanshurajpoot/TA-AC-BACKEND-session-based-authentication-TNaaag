
import dotenv from "dotenv"
import User  from "../models/User.js";
import connectDB from "../config/db.js";
import mongoose from "mongoose";

dotenv.config({ path: "../.env" })

const createAdmin = async()=>{
   try{
    await connectDB()
    const email = process.env.ADMIN_EMAIL
    const password = process.env.ADMIN_PASSWORD

    const exitingAdmin = await User.findOne({email})
    if(exitingAdmin){
        console.log("⚠️ Admin already exists")
        await mongoose.connection.close()
        return
    }

    await User.create({
        name:"Himanshu",
        email,
        password,
        role:"admin"

    })
    console.log("✅ Admin created successfully")
    await mongoose.connection.close()
    return
   }catch(err){
       console.error("❌ Error:", err.message)
        await mongoose.connection.close()
   }
    
}

createAdmin()