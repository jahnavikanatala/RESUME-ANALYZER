import multer from "multer";
import { Request } from "express";

// Store file in memory as Buffer for fast parsing without disk operations
const storage = multer.memoryStorage();

// File filter to allow only PDFs, DOCX, and TXT files
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimeTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
    "application/msword", // .doc
    "text/plain" // .txt
  ];

  const ext = file.originalname.split(".").pop()?.toLowerCase();
  const allowedExtensions = ["pdf", "docx", "doc", "txt"];

  if (allowedMimeTypes.includes(file.mimetype) || (ext && allowedExtensions.includes(ext))) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file format. Please upload a PDF, DOCX, or TXT file.") as any, false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});
