import express from "express";
import cookieParser from "cookie-parser";
import indexRoutes from "./routes/index.js";
import morgan from 'morgan'
import path from "path";
import url from "url";


const app = express();

// Middleware configuration
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));


const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

app.use(express.static(path.join(__dirname, "/public")));

// Basic health check route
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'AI Detector API Server is running',
    });
});

app.use("/api", indexRoutes);

app.use("*name", (req, res) =>
    res.sendFile(path.join(__dirname, "..", "public", "index.html")),
);


export default app;
