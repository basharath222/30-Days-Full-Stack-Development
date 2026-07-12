import express from "express";
import mongoose from "mongoose";
import { mongodb,port } from "./config.mjs";
import router from "./src/routers/route.mjs";
import cors from 'cors';
const app = express();
app.use(express.json());
app.use(cors());
mongoose.connect(mongodb).then(()=>console.log("database connected")).catch((err)=>console.log("Error Occured"+err));

app.use('/api',router);
app.listen(port,()=>{
    console.log("The server is started.")
})