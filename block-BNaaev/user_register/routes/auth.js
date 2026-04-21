import express from "express"

import{getRegisterPage, postRegister} from "../controllers/authController.js"

const router = express.Router()


router.get("/register", getRegisterPage)
router.post("/register", postRegister)

export default router
