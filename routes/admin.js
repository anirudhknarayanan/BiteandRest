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

router.get("/availableRooms",verifyAdminToken,roomsController.availabeRooms)
router.get("/category",verifyAdminToken,roomsController.loadCategoryPage)
router.post('/addCategory',verifyAdminToken, upload.single('mainImage'), roomsController.addCategory);
router.delete('/deleteCategory/:id',verifyAdminToken,roomsController.deleteCategory)


export default router