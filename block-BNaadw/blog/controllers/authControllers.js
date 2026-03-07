import User from "../models/User.js"
import Article from "../models/Articles.js";

import bcrypt from "bcrypt"


export const getDashboardPage = async (req, res, next) => {
  try {
    const articles = await Article.find({});

    res.render("dashboard", {
      user: req.session.user || null,
      articles: articles
    });

  } catch (err) {
    next(err);
  }
};


export const getRegisterPage = async (req, res, next)=>{
      try{
       return res.render("register")
      }catch(err){
        next(err)
      }
}


export const postRegisterPage = async (req, res, next) => {
  try {
    const { email, password, firstName, lastName, city } = req.body;

    // 1️⃣ Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash("errors", "User already exists. Please login.");
      return res.redirect("/api/auth/register");
    }

    // 2️⃣ Password validation
    if (!password || password.length < 5) {
      req.flash("errors", "Password must be at least 5 characters long");
      return res.redirect("/api/auth/register");
    }

    // 3️⃣ Create user
    const user = await User.create({
      firstName,
      lastName,
      email,
      password, // hashed via schema middleware
      city,
    });

    console.log("User created:", user.email);

    // 4️⃣ Success
    req.flash("success", "Registration successful. Please login.");
    return res.redirect("/api/auth/login");

  } catch (err) {
    next(err); // ✅ correct
  }
};

export const getloginPage = async (req,res,next)=>{
    try{
      return res.render("login")
    }catch(err){
       next(err)
    }
}

export const postLoginPage = async (req,res,next)=>{
    try{
        const {email, password} = req.body
        let existingUser = await User.findOne({email})
       console.log(existingUser)

        if(!email || !password){
            req.flash("errors", "Email and Password is required")
           return res.redirect("/api/auth/login")
        }

        if(!existingUser){
            req.flash("errors", "This user does not exist")
           return res.redirect("/api/auth/login")
        }

        const match = await bcrypt.compare(password, existingUser.password)
        if(!match){
            req.flash("errors", "Password is wrong")
            return res.redirect("/api/auth/login")
        }
        
        // Store user in session
        req.session.user = {id : existingUser._id , email: existingUser.email}

        req.flash("success", "Login successful")
       return res.redirect("/api/auth/dashboard")


    }catch(err){
        next(err)
    }
}

export const logOutPage = async (req,res, next)=>{
  req.session.destroy(err=>{
    if(err){
      console.error(err);
      req.flash("errors", "Logout failed. Try again.");
      return res.redirect("/api/auth/dashboard");
    }
    return res.redirect("/api/auth/login")
  })
}

