import mongoose, { model } from "mongoose";
const sample1Schema = mongoose.Schema({
    name:String,
    email:String,
    password:String,
    age:Number,
    phone:String
},{timestamps:true});
export default mongoose.model("sample1",sample1Schema);