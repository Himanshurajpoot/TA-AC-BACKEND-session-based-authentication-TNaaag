import User from "../models/User.js";
import bcrypt from "bcrypt";

// ================= GET REGISTER PAGE =================
export const getRegisterPage = async (req, res, next) => {
  try {
    return res.render("register");
  } catch (err) {
    next(err);
  }
};

// ================= POST REGISTER =================
export const postRegister = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Email already exists
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash("errors", "User already exists. Please login.");
      return res.redirect("/api/auth/register");
    }

    // Password validation
    if (!password || password.length < 4) {
      req.flash("errors", "Password must be at least 4 characters long");
      return res.redirect("/api/auth/register");
    }

    // Hash password
    let hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    req.flash("success", "Registration successful. Please login.");
    return res.redirect("/api/auth/login");
  } catch (err) {
    next(err);
  }
};

// ================= GET LOGIN PAGE =================
export const getLoginPage = async (req, res, next) => {
  try {
    return res.render("login");
  } catch (err) {
    next(err);
  }
};

// ================= POST LOGIN =================
export const postLoginPage = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Empty fields check
    if (!email || !password) {
      req.flash("errors", "Email and Password are required");
      return res.redirect("/api/auth/login");
    }

    // Email registered?
    let registeredUser = await User.findOne({ email });
    if (!registeredUser) {
      req.flash("errors", "Email is not registered");
      return res.redirect("/api/auth/login");
    }

    // Password check
    const isMatch = await bcrypt.compare(password, registeredUser.password);
    if (!isMatch) {
      req.flash("errors", "Password is wrong");
      return res.redirect("/api/auth/login");
    }

    // Store user in session
    req.session.user = { id: registeredUser._id, name: registeredUser.name, email: registeredUser.email };

    req.flash("success", "Login successful");
    res.redirect("/api/auth/dashboard");
  } catch (err) {
    next(err);
  }
};

// ================= DASHBOARD PAGE =================
export const getUsersPage = async (req, res, next) => {
  try {
    if (!req.session.user) {
      req.flash("errors", "You must login first");
      return res.redirect("/api/auth/login");
    }
    res.render("dashboard", { user: req.session.user });
  } catch (err) {
    next(err);
  }
};

// ================= LOGOUT =================
export const logoutUser = (req, res, next) => {
  req.session.destroy(err => {
    if (err) {
      console.error(err);
      req.flash("errors", "Logout failed. Try again.");
      return res.redirect("/api/auth/dashboard");
    }
    res.redirect("/api/auth/login");
  });
};
