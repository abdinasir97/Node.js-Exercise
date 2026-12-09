import express from "express";
import { Login, Register } from "../controllers/Auth";
const route = express.Router()

route.use('/',Register)
route.use('/login',Login)
route.use('/profile', (req,res)=>{
    res.json(req.body)
})


export default route