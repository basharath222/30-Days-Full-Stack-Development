import express from 'express';
import {userDetail,createUser,getCountry} from '../controllers/userController.mjs';

const router = express.Router();
// router.get('/',(req,res)=>{
//     res.send("This is from router");
// })
router.get('/',userDetail)
router.get('/country/:name',getCountry); //path parameter
router.post('/create',createUser);

export default router;