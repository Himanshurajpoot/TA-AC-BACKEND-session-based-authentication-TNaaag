import User from  "../models/User.js";
import bcrypt from "bcrypt"

export const getHomePage = async (req, res , next )=>{
    try{

     return res.render("dashboard")
    }catch(err){
        next(err)
    }
 
}

export const gatRagisterPage = async(req, res, next)=>{
    try{
        return res.render("register");
    }catch(err){
        next(err)
    }
}

export const postRegisterPage = async(req, res, next)=>{
    try{
      const { name, email, password } = req.body;

      let existingUser = await User.findOne({email})
      if(existingUser){
        req.flash("errors", "User already exists. Please login.");
        return res.redirect("/api/auth/register")
      }

      if (!password || password.length < 5) {
      req.flash("errors", "Password must be at least 5 characters long");
      return res.redirect("/api/auth/register");
    }

      let user = await User.create({
        name,
        email,
        password,
      })

      req.flash("success", "Registration successful. Please login.");
      return res.redirect("/api/auth/login");
    }catch(err){
        next(err)
    }
}

export const getLoginPage = async(req,res,next)=>{
    try{
        return res.render("login")
    }catch(err){
        next(err)
    }
}


export const postLoginPage = async(req,res,next)=>{
    try{
       const {email, password}=req.body;

       if(!email || !password){
        req.flash("errors", "Email and Password are required");
        return res.redirect("/api/auth/login")
       }

       let registeredUser = await User.findOne({email})
       if(!registeredUser){
        req.flash("errors", "Email is not registered");
        return res.redirect("/api/auth/login")
       }

       const match =  await bcrypt.compare(password, registeredUser.password)
       if(!match){
          req.flash("errors", "Password is wrong");
          return res.redirect("/api/auth/login");
       }
       
      return res.redirect("/api/auth/dashboard")
 
    }catch(err){
        next(err)
    }
}