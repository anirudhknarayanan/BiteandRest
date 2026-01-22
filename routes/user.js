import express from "express"
const router = express.Router()

import userController from "../controllers/user/userController.js"
router.get("/signup",userController.signupPage)
router.get("/login",userController.userLogin)
router.get("/",userController.loadHomePage)

export default router