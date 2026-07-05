const express = require('express');
const taskController = require('../controllers/task.controllers');
// const authMiddleware = require('../middleware/auth.middleware');
const router = express.Router();

// router.use(authMiddleware); // Protect all task routes

router.get('/get-tasks', taskController.getTasks);
router.post('/create-post', taskController.createTask);

module.exports = router;
