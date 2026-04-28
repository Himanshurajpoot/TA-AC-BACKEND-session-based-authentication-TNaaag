import express from "express"

import{getRegisterPage, postRegister, getLoginPage,userLogedIn, getDashboaredPage, logOut} from "../controllers/authController.js"

import { isAuthenticated } from "../middilware/velidationAuth.js"
const router = express.Router()


router.get("/register", getRegisterPage)
router.post("/register", postRegister)
router.get("/login", getLoginPage)
router.post("/login", userLogedIn)
router.get("/dashboard", isAuthenticated, getDashboaredPage)
router.get("/logout", logOut)
export default router