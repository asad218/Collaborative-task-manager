const express = require('express');
const authroutes = require('./routes/auth.routes');
const taskroutes = require('./routes/task.routes');
const cookieParser = require('cookie-parser');
const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use('/api/auth', authroutes);
app.use('/api/tasks', taskroutes);

module.exports = app;
