import express from "express"
const router = express.Router()

import {getUserRegisterPage,userRegistered,getUserLoginPage, userLogedIn, userLogOut} from "../controllers/userAuthController.js"
import { isAuthenticated } from "../middleware/auth.js"
router.get("/register", getUserRegisterPage)
router.post("/register", userRegistered)
router.get("/login", getUserLoginPage)
router.post("/login", userLogedIn)
router.get("/logout", isAuthenticated, userLogOut)

export default router