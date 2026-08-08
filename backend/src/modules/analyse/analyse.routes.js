import { Router } from "express";
import { analyseTextController } from "./analyse.controller.js";

const router = Router();

router.post("/", analyseTextController);

export default router;
