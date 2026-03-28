import express from "express"

import { getProductRegisterPage ,productRegistered,getProductsList,editProduct,singleProduct, updateProduct, deleteProduct} from "../controllers/productController.js"
import { isAuthenticated , isAdmin} from "../middleware/auth.js"


const router = express.Router()

router.get("/", isAuthenticated,getProductsList)
router.get("/new", isAuthenticated,isAdmin, getProductRegisterPage)
router.post("/", isAuthenticated,isAdmin,productRegistered)
router.get("/:id", isAuthenticated,singleProduct)
router.post("/:id",isAuthenticated,isAdmin, updateProduct)
router.get("/edit/:id", isAuthenticated,isAdmin,editProduct)
router.get("/delete/:id",isAuthenticated,isAdmin, deleteProduct)

export default router