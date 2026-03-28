import express from "express"

const router = express.Router()

import{addToCart, listCarts} from "../controllers/cartController.js"
import { isAuthenticated } from "../middleware/auth.js"

router.get("/", isAuthenticated, listCarts)
router.get("/add/:id",isAuthenticated, addToCart)

export default router