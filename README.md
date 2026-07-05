# Collaborative Task Manager (TaskFlow)

This is a web app I built to help manage and keep track of tasks. It has a React frontend styled with Tailwind CSS, and an Express/Node.js backend with MongoDB for storing everything.

## What it does
* Register and Login: Separate roles for Employee and Manager.
* Managers can create tasks (with titles, description, and due dates).
* Employees and Managers can view all current tasks.
* Auth is handled using JWT tokens stored securely in HTTP-only cookies (fixed CORS issues so it actually works in the browser now!).

## Screens

### Tasks Dashboard
![Tasks Dashboard](./screenshots/tasks_dashboard.png)

### Create New Task
![Create Task](./screenshots/create_task.png)

## Tech Stack
* **Frontend**: React (Vite), Tailwind CSS, Axios, React Router
* **Backend**: Node.js, Express, Mongoose (MongoDB), JWT, cookie-parser, CORS

---

## How to run it locally

### 1. Database Setup
Make sure you have MongoDB running. Create a `.env` file in the root folder with:
```env
MONGOOSE_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### 2. Backend Setup
Go to the `Backend` folder, install dependencies, and run:
```bash
cd Backend
npm install
node server.js
```
The server will start on port `3000`.

### 3. Frontend Setup
Go to the frontend directory `Frontend/Collaborative task-manager`, install dependencies, and run:
```bash
cd "Frontend/Collaborative task-manager"
npm install
npm run dev
```
The client will run on port `5173`. Open `http://localhost:5173` in your browser.
