import express from "express"
const router = express.Router()

import userController from "../controllers/user/userController.js"
import checkinController from "../controllers/user/checkinController.js"
import {userOptional,verifyToken} from "../middlewares/auth.js"

router.get("/signup",userController.signupPage)
router.post("/signup",userController.signin)
router.post("/verify-otp",userController.verifyOtp)
router.post("/resend-otp",userController.resendOtp)
router.get("/login",userController.userLogin)
router.post("/login",userController.postLogin)
router.get("/logout",userController.logout)
router.get("/",userController.loadHomePage)


//hotel
router.get("/rooms",verifyToken,checkinController.loadRooms)
router.get("/roomDetails",verifyToken,checkinController.roomDetails)

export default router