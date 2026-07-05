const mongoose  = require("mongoose");

const taskSchema = new mongoose.Schema({
    title:{
        type:String,
        required: true
    },
    body:String,
    date: { type: Date, default: Date.now }
})

const taskModel =  new mongoose.model("tasks",taskSchema);
module.exports = taskModel;