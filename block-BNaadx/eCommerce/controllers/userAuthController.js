import User from "../models/User.js"
import bcrypt from "bcrypt"


// register user
export const getUserRegisterPage = async(req, res, next)=>{
    try{
      return res.render("register")
    }catch(err){
        next(err)
    }
}

export const userRegistered = async (req,res,next)=>{
    try{
      const {email, password,name} =req.body
      const existingUser = await User.findOne({email})
       if(existingUser){
         req.flash("errors", "User already exists. Please login.");
         return res.redirect("/api/auth/users/register");
       }

       if(!password||password.length<5){
           req.flash("errors", "Password must be at least 5 characters long");
          return res.redirect("/api/auth/users/register")
       }

      const user = await User.create({
          name,
          email,
          password,
          
       })
       console.log("User Created:",  user)

         // 4️⃣ Success
       req.flash("success", "Registration successful. Please login.");
       return res.redirect("/api/auth/users/login");
    }catch(err){
        next(err)
    }
}


// login user

export const getUserLoginPage = async(req,res,next)=>{
    try{
     return res.render("login")
    }catch(err){
        next(err)
    }
}


export const userLogedIn = async(req,res,next)=>{
    try{
       const {email, password}=req.body
       const existingUser = await User.findOne({email})
       if(!existingUser){
        req.flash("errors", "Account not found. Please create an account.")
        res.redirect("/api/auth/users/login")
       }

       if(!email || !password){
         req.flash("errors", "Email and Password is required")
         res.redirect("/api/auth/users/login")
       }

       const isMatch = await existingUser.comparePassword(password)
       if(!isMatch){
        req.flash("errors", "Password is wrong")
        res.redirect("/api/auth/users/login")
       }
        
        // Store user in session
        req.session.user = {id : existingUser._id , email: existingUser.email,role:existingUser.role,name:existingUser.name}

       req.flash("success", "Login successful")
       return res.redirect("/api/dashboard")


    }catch(err){
        next(err)
    }
}

export const userLogOut = async(req,res,next)=>{
   req.session.destroy(err=>{
    if(err){
      console.error(err);
      req.flash("errors", "Logout failed. Try again.");
      return res.redirect("/api/auth/dashboard");
    }
    return res.redirect("/api/auth/users/login")
  })
}