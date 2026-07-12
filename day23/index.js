const express = require('express');
const app = express();
app.get('/',(req,res)=>{
    res.send("This is a response from backend")
})
app.get('/intro',(req,res)=>{
    res.send("Hi i am Basharath");
})
app.listen(8000,()=>{
    console.log("The server is started")
})