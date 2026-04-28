import User from "../models/User.js"


export const getDashboaredPage = async (req, res, next) => {
  try {
    // get user from session
    const userId = req.session.userId;

    // find user in DB
    const user = await User.findById(userId);

    // send user to EJS
    res.render("dashboard", { user });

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

export const postRegister = async (req, res, next) => {
    try {
        const { email } = req.body;

        // 🔍 Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log("User already exists");
            return res.redirect("/api/auth/register");
            // OR res.redirect("/api/auth/register");
        }

        // ✅ Create new user
        const newUser = await User.create(req.body);

        console.log(newUser, "User registered successfully ✅")
        // ✅ Send response
       return res.redirect("/api/auth/login");

    } catch (err) {
        next(err);
    }
};

export const getLoginPage = async (req,res,next)=>{
   try{
    return res.render("login")
   }catch(err){
    next(err)
   }
}


export const userLogedIn = async(req,res,next)=>{
    try{
        const {email, password} = req.body

         if(!email || !password){
            console.log("Email and Password is required")
            return res.redirect("/api/auth/login")
        }


        const exist = await User.findOne({email})
        if(!exist){
         console.log("User are Not exist")
         return res.redirect("/api/auth/login")
        }

       

        const isMatch = await exist.comparePassword(password)

        if(!isMatch){
            console.log("Password is wrong")
            return res.redirect("/api/auth/login")
        }
     
        req.session.userId = exist._id
        res.redirect("/api/auth/dashboard")

    }catch(err){
        next(err)
    }
}

// logout

export const logOut = async(req,res,next)=>{
   req.session.destroy(err=>{
    if(err){
      console.error(err);
      req.flash("errors", "Logout failed. Try again.");
      return res.redirect("/api/auth/dashboard");
    }
    return res.redirect("/api/auth/login")
  })
}