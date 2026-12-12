# Task Management System – MongoDB & Mongoose

A RESTful Task Management API developed using **Node.js, Express.js, and MongoDB**, demonstrating backend development, database integration, and REST API implementation through two progressive milestones.

## Project Overview

This project focuses on building a structured task management backend with essential CRUD operations, database connectivity, data validation, and efficient API request handling.

## Project Structure

```text
Task Management System - MongoDB_Mongoose/
│
├── milestone3/
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
└── milestone3_mongoose/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── taskController.js
    ├── middleware/
    │   └── errorMiddleware.js
    ├── models/
    │   └── taskModel.js
    ├── routes/
    │   └── taskRoutes.js
    ├── package.json
    ├── package-lock.json
    └── server.js
```

## Key Features

- Create, retrieve, update, and delete tasks.
- Filter tasks by status and priority.
- Search tasks using keywords.
- Sort tasks by due date.
- Generate task statistics.
- MongoDB database integration using Mongoose.
- Schema validation and structured data management.
- Centralized error handling.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | NoSQL database |
| Mongoose | ODM and schema validation |
| MongoDB Compass | GUI for database management and visualization |
| Postman | API testing |
| Visual Studio Code | Development environment |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | View task statistics |

## Task Attributes - MongoDB Client
- id
- Title
- Description
- Status: Pending, InProgress, Completed
- Priority: Low, Medium, High
- Due Date

## Task Attributes - Mongoose
- id
- Title
- Description
- Status: Pending, InProgress, Completed
- Priority: Low, Medium, High
- Due Date
- createdAt
- updatedAt

## API Testing

All implemented API operations are tested using Postman to verify request handling, response status codes, data validation, and database operations.

## URL Testing in Postman - MongoDB Client

### GET METHOD
<img width="1124" height="885" alt="Screenshot 2026-12-04 164614" src="https://github.com/user-attachments/assets/6124bf79-7361-4828-be04-3298f41945fb" />

### POST METHOD
<img width="1122" height="858" alt="Screenshot 2026-12-04 165638" src="https://github.com/user-attachments/assets/0d2d2de9-e348-4347-928f-2e4024667da4" />

### PATCH METHOD 
<img width="1119" height="861" alt="Screenshot 2026-12-04 165832" src="https://github.com/user-attachments/assets/4776b759-f5da-4a83-aec1-be362bda34ee" />

### DELETE METHOD
<img width="1124" height="860" alt="Screenshot 2026-12-04 165912" src="https://github.com/user-attachments/assets/9ceb2649-3699-48e3-9165-e89aaf0755d6" />


## URL Testing in Postman - Mongoose

### GET METHOD
<img width="1386" height="856" alt="Screenshot 2026-12-12 144100" src="https://github.com/user-attachments/assets/ad826110-f152-48bf-a00c-445b05169dff" />

### POST METHOD
<img width="1391" height="832" alt="Screenshot 2026-12-12 152619" src="https://github.com/user-attachments/assets/8e944fb6-f9dd-43ed-953f-3b533dbfa896" />

### PATCH METHOD
<img width="1388" height="831" alt="Screenshot 2026-12-12 153002" src="https://github.com/user-attachments/assets/d391b0f0-7069-4ddd-8617-0f300179e067" />

### DELETE METHOD
<img width="1387" height="832" alt="Screenshot 2026-12-12 153819" src="https://github.com/user-attachments/assets/0ec100e6-3bcf-4e8d-8ce9-fee75dbe3631" />


## Learning Outcomes

- Understanding RESTful API architecture.
- Implementing CRUD operations.
- Integrating MongoDB with Node.js.
- Working with Mongoose models and schemas.
- Managing routes, controllers, and middleware.
- Testing backend APIs using Postman.

## Conclusion

This project demonstrates practical backend development skills through a modular REST API architecture and MongoDB integration, providing a foundation for developing scalable data-driven applications.
