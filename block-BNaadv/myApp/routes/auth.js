import express from "express";
import {gatRagisterPage,postRegisterPage, getLoginPage, getHomePage, postLoginPage} from "../controllers/authController.js"
const router = express.Router();

router.get("/register", gatRagisterPage)
router.post("/register", postRegisterPage)
router.get("/login", getLoginPage)
router.post("/login", postLoginPage)
router.get("/dashboard", getHomePage)

export default router