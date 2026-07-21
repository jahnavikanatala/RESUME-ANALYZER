import { Request, Response } from "express";
import { ParserService } from "../services/pdfService.js";
import { GeminiService } from "../services/geminiService.js";

export class AnalyseController {
  static async analyse(req: Request, res: Response): Promise<void> {
    try {
      const { jobDescription } = req.body;
      const file = req.file;

      // 1. Validation Checks
      if (!jobDescription || jobDescription.trim() === "") {
        res.status(400).json({ error: "Job description is required and cannot be empty." });
        return;
      }

      if (!file) {
        res.status(400).json({ error: "Resume file (PDF, DOCX, or TXT) is required." });
        return;
      }

      // 2. Extract Resume Text
      let resumeText = "";
      try {
        resumeText = await ParserService.extractText(file.buffer, file.mimetype, file.originalname);
      } catch (parseError: any) {
        console.error("Text extraction failed:", parseError);
        res.status(422).json({ error: `Could not parse the uploaded file: ${parseError.message}` });
        return;
      }

      if (!resumeText || resumeText.trim() === "") {
        res.status(422).json({ error: "The uploaded resume file appears to be empty or contains unreadable text." });
        return;
      }

      // 3. Perform Analysis via Gemini Service
      const analysisResult = await GeminiService.analyzeResume(resumeText, jobDescription);

      // 4. Return Structured Result
      res.status(200).json(analysisResult);
    } catch (error: any) {
      console.error("Analysis controller failed:", error);
      res.status(500).json({
        error: "An unexpected error occurred during analysis.",
        details: error.message || error,
      });
    }
  }
}
