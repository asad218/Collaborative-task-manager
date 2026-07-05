const taskModel = require("../models/task.model");
const jwt = require('jsonwebtoken')

const createTask = async (req, res) => {
    const token = req.cookies.token ;
        if(!token){
            return res.status(401).json({
                message:"forbidden"
            })
        }
    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded.post!== 'Manager'){
            return res.status(403).json({
                message:"Not authorized"
            })
        }


        const { title, body, date } = req.body;

        if (!title || !body  ) {
            return res.status(400).json({ message: "Title , body , date  is required" });
        }

        const newtask = await taskModel.create({
            title,
            body,
            date
        });

        return res.status(201).json({
            message: "Task created successfully",
            task: newtask
        });
    } 
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

const getTasks = async (req, res) => {

      const token = req.cookies.token;


    try {

        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        if(decoded.post !== 'Manager'&& decoded.post!=='employee'){
            return res.status(403).json({
                message:"   ! forbidden ,you are not allowed "
            })
        }

        const tasks = await taskModel.find();
        return res.status(200).json({
            tasks
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};



module.exports = { createTask, getTasks };
