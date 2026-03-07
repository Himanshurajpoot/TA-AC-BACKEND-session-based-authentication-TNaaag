import express from "express"

import { getDashboardPage,getRegisterPage, postRegisterPage, getloginPage,postLoginPage, logOutPage} from "../controllers/authControllers.js"
import { isAuthenticated } from "../middleware/auth.js"
const router = express.Router()

router.get("/dashboard",isAuthenticated, getDashboardPage)
router.get("/register" , getRegisterPage)
router.post("/register", postRegisterPage)
router.get("/login", getloginPage)
router.post("/login", postLoginPage)
router.get("/logout", logOutPage)
export default router