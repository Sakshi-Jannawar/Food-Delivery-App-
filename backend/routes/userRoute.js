import express from "express"
import {loginUser,registerUser} from "../controllers/userController.js"

const userRoute = express.Router()

//login user
userRoute.post("/login",loginUser)

//register user
userRoute.post("/register",registerUser)

export default userRoute
