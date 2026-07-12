import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://basharaths2006_db_user:tlSujMVpMmV8QLqY@cluster0.go2rbwt.mongodb.net/sample1").then(()=>console.log("Database connected successfully!")).catch((err)=>console.log("Error",err));

app.get('/',(req,res)=>{
    res.send("Api is calling")
})

app.listen(8000,()=>{
    console.log("Backend started");
})