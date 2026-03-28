import express from "express";

import {getDashboardPage} from "../controllers/dashboardControllers.js"
import { isAuthenticated } from "../middleware/auth.js";
const router = express.Router()

router.get("/", isAuthenticated, getDashboardPage)


export default router