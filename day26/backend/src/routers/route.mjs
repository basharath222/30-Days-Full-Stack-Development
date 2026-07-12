import express from "express";
import { createSample1User } from "../controllers/sample1Controller.mjs";
const router = express.Router();
router.get('/',(req,res)=>{
    res.send({
        status: "ok",
        message: "I am connected"
    })
})

router.post('/sample1',createSample1User)

export default router
