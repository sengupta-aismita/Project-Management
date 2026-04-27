import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();

app.get("/", (req,res)=>{
    res.send("Hello World!");
});

//basic configurations
app.use(express.json({limit: "16kb"})) // parses JSON data in the request body
app.use(express.urlencoded({extended: true, limit: "16kb"})) //parses form data using POST req
app.use(express.static("public")) //serves static files from the "public" directory
app.use(cookieParser());

//cors configurations
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173", // Allow multiple origins from env variable or default to localhost
    credentials: true, // Allow cookies and credentials
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"], // Allowed HTTP methods
    allowedHeaders: ["Authorization", "Content-Type"] // Allowed headers
}))

//import the routes

import healthCheckRouter from "./routes/healthcheck.routes.js"; //healthcheck route
import authRouter from "./routes/auth.routes.js"

app.use("/api/v1/healthcheck", healthCheckRouter)
app.use("/api/v1/auth", authRouter)


export default app;