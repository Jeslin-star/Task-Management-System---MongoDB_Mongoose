const express = require('express');//import express 
const taskRoutes = require('./routes/taskRoutes')
const connectDB = require('./config/db');
const errMiddleware = require('./middleware/errorMiddleware');
const app = express();//creates ab express application instance
app.use(express.json());//parses json from req body(incoming)

app.use("/api/tasks", taskRoutes)

app.use(errMiddleware);

const startServer = async () => {
    await connectDB();

    app.listen(3000, () => {
        console.log("Server started on port 3000");
    });
};

startServer();