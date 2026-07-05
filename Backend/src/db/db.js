const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGOOSE_URI);   
        console.log("database connected");
    }
    catch(err){
        console.error("db connection failed:", err.message || err);
    }
}
module.exports = connectDB;
    
