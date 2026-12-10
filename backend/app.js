
import "dotenv/config";
import express from 'express';
import helmet from 'helmet';
import errorHandler from './middleware/errorHandler.js';
import studentRouter from './route/studentRouter.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import aiRouter from "./route/aiRouter.js";


const app = express();

const allowedOrigins = [
    process.env.CLIENT_URL,
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174"
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());
app.use(helmet());

// Read cookies before handling routes
app.use(cookieParser());

// ADDED: Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend server is running successfully!"
    });
});

app.use("/api/ai", aiRouter);

// Student routes
app.use("/api/students", studentRouter);

app.get("/api/student", (req, res) => {
    res.json({
        message: "student api"
    });
});

app.get("/health",(req,res)=>{
    res.status(200).json({
        success : true
    })
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});

app.use(errorHandler);

export default app;
