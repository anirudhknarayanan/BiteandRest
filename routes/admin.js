import express from "express"
const router = express.Router()

import adminController from "../controllers/admin/adminController.js"
import { verifyAdminToken } from "../middlewares/auth.js"

router.get("/",verifyAdminToken,adminController.loadDashboard)
router.get("/login",adminController.adminLogin)
router.post("/login",adminController.postLogin)

export default router