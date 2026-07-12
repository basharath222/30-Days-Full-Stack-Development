import express from 'express';
import router from './src/routes/route.mjs';
const app = express();
app.use(express.json());

app.use('/',router)

app.listen(8000,()=>{
    console.log("The server begins...");
})
