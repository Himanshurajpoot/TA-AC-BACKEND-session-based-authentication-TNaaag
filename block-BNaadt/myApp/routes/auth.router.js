import express from "express";
import {
  getRegisterPage,
  postRegister,
  getLoginPage,
  postLoginPage,
  getUsersPage,
  logoutUser,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/register", getRegisterPage);
router.post("/register", postRegister);

router.get("/login", getLoginPage);
router.post("/login", postLoginPage);

router.get("/dashboard", getUsersPage);
router.get("/logout", logoutUser);

export default router;
