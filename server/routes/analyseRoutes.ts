import { Router } from "express";
import { upload } from "../middleware/upload.js";
import { AnalyseController } from "../controllers/analyseController.js";

const router = Router();

// Endpoint for resume analysis
router.post("/analyse", upload.single("resume"), AnalyseController.analyse);

export default router;
