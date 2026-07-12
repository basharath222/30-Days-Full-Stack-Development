import express from 'express';
import { router } from './src/routers/route.mjs';
const app = express();
app.use(express.json());

app.use('/',router)


app.listen(8000,()=>{
    console.log("User signup page is loading...");
})