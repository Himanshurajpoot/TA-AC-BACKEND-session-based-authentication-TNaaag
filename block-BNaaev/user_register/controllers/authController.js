import User from "../models/User.js"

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
            return res.send("User already exists ❌");
            // OR res.redirect("/api/auth/register");
        }

        // ✅ Create new user
        const newUser = await User.create(req.body);

        console.log(newUser)
        // ✅ Send response
        res.send("User registered successfully ✅");

    } catch (err) {
        next(err);
    }
};

