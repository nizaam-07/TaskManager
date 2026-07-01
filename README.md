Project Description

This is a simple Task Manager application built using the MERN stack (MongoDB, Express.js, React, and Node.js). The application allows users to create, view, update, delete, and search tasks.

This project was created as part of a learning assignment to practice CRUD operations, REST APIs, MongoDB, and React.

Features:
 Add a new task
 View all tasks
 Update task status
 Delete a task
 Search tasks by title
 Input validation
 Error handling
 Loading messages while data is being processed
 Responsive layout for smaller screens

Technologies Used:

Backend:

 Node.js
 Express.js
 MongoDB
 Mongoose

Frontend:

 React
 Axios
 CSS

Project Structure:


todo-backend/ controllers/ models/ routes/ services/ server.js

todo-frontend/ src/ components/ api.js App.js App.css


Installation:

Backend:

cd todo-backend
npm install
npm start

Frontend:


cd todo-frontend
npm install
npm start

API Endpoints:

 Method - Endpoint - Description 
 GET - /api/tasks - Get all tasks 
 GET -  /api/tasks/:id - Get task by ID 
 POST - /api/tasks - Create task 
 PUT - /api/tasks/:id - Update task 
 DELETE - /api/tasks/:id - Delete task 
 GET - /api/tasks/search?title=abc - Search tasks

live link:
