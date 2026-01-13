const moongose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();


const db = ()=>{
    moongose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log('connected to mongodb');
        
    })
    .catch((err)=>{
        console.log("error connecting to mongodb");
        
    })
}

module.exports = db;
