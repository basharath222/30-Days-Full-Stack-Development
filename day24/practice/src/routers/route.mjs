import express from "express";
import {homepage,userSignin,userLogin} from '../controllers/userController.mjs'
const router = express.Router();

router.get('/',homepage)
router.get('/signin',userSignin)
router.get('/login/:name/:password',userLogin);

export {router}