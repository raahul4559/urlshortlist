const express = require("express");
const urlRoute = require('./routes/url.js')
const dotenv = require('dotenv')
const db = require("./utilis/db.js")

dotenv.config();

const app = express();
const PORT = 8001 || process.env.PORT;

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/url', urlRoute);


db();

app.listen(PORT,()=>{
    console.log(`Server Started at ${PORT}`);
    
})