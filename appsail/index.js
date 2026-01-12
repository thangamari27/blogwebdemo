const express = require('express');
const mongoose = require('mongoose');
// const cors = require('cors') 
require('dotenv').config();
// Database config
const dbConnection = require('./db/mongodb')

// Api Document config
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const blogRoute = require('./routes/blogRoute');

// express app
const app = express();
// Database connection
dbConnection();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cors({
//   origin: "http://localhost:5173",
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"],
// }));

// Blog Routes
// Swagger UI endpoint
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Blog UI endpoints
app.use('/api/blogs', blogRoute);

// app listen 
const PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || process.env.PORT;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
    try{
        console.log(`Server running http://localhost:${PORT}`);
    }catch(err){
        console.error(err.message);
    }
})