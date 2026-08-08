import express from "express";
import cookieParser from "cookie-parser";
import indexRoutes from "./routes/index.js";

const app = express();

// Middleware configuration
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Basic health check route
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'AI Detector API Server is running',
    });
});

app.use("/api", indexRoutes);

export default app;
