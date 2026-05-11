//backend folder me models, routes, controllers, middleware, config, server.js, .env
//npm init -y
//npm install express mongoose dotenv bcryptjs jsonwebtoken cors
//first i will write the code for server.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require('./routes/authRoutes')

dotenv.config();

const app = express();

//middleware
app.use(express.json());
app.use(cors());

//test routes
app.get("/", (req, res) => {
    res.send("Api is running");
})

//connect db
connectDB();
//server start
const PORT = process.env.PORT || 5000;

app.use("/api/", authRoutes)

//
app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})
