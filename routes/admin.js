import express from "express"
import upload from "../middlewares/upload.js"
const router = express.Router()

import adminController from "../controllers/admin/adminController.js"
import roomsController from "../controllers/admin/roomsController.js"
import { verifyAdminToken } from "../middlewares/auth.js"

router.get("/",verifyAdminToken,adminController.loadDashboard)
router.get("/login",adminController.adminLogin)
router.post("/login",adminController.postLogin)


// room manegement

router.get("/availableRooms",roomsController.availabeRooms)
router.get("/category",roomsController.loadCategoryPage)
router.post('/addCategory', upload.single('mainImage'), roomsController.addCategory);


export default router