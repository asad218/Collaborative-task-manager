const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        lowercase:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    post:{
        type: String,
        enum:['employee','Manager'],
        default:'employee'
    }
});

const userModel = mongoose.model('user', userSchema);
module.exports = userModel;