import { Router } from "express";
import analyzeRoutes from "../modules/analyse/analyse.routes.js";

const router = Router();

router.use("/analyze", analyzeRoutes);

export default router;