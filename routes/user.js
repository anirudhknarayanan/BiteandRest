import express from "express"
const router = express.Router()

import userController from "../controllers/user/userController.js"
import {userOptional,verifyToken} from "../middlewares/auth.js"

router.get("/signup",userController.signupPage)
router.post("/signup",userController.signin)
router.post("/verify-otp",userController.verifyOtp)
router.post("/resend-otp",userController.resendOtp)
router.get("/login",userController.userLogin)
router.post("/login",userController.postLogin)
router.get("/logout",userController.logout)
router.get("/",userController.loadHomePage)

export default router