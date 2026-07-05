const mongoose = require('mongoose');
const app = require('./src/app');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const connectDB= require('./src/db/db')

connectDB();

app.listen(3000, ()=>{
    console.log("server is running on port 3000");
});
