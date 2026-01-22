import express from "express"
const router = express.Router()

import userController from "../controllers/user/userController.js"

router.get("/",userController.loadHomePage)

export default router