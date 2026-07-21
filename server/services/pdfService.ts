import * as pdf from "pdf-parse";
import mammoth from "mammoth";

export class ParserService {
  /**
   * Extracts text from a PDF buffer
   */
  static async parsePDF(buffer: Buffer): Promise<string> {
    try {
      const pdfParser = (pdf as any).default || pdf;
      const data = await pdfParser(buffer);
      return data.text || "";
    } catch (error: any) {
      console.error("Error parsing PDF:", error);
      throw new Error(`Failed to parse PDF document: ${error.message}`);
    }
  }

  /**
   * Extracts text from a DOCX buffer
   */
  static async parseDOCX(buffer: Buffer): Promise<string> {
    try {
      const result = await mammoth.extractRawText({ buffer });
      return result.value || "";
    } catch (error: any) {
      console.error("Error parsing DOCX:", error);
      throw new Error(`Failed to parse DOCX document: ${error.message}`);
    }
  }

  /**
   * Extracts text based on mime type
   */
  static async extractText(buffer: Buffer, mimeType: string, originalName: string): Promise<string> {
    const ext = originalName.split(".").pop()?.toLowerCase();
    
    if (mimeType === "application/pdf" || ext === "pdf") {
      return await this.parsePDF(buffer);
    } else if (
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      mimeType === "application/msword" ||
      ext === "docx" ||
      ext === "doc"
    ) {
      return await this.parseDOCX(buffer);
    } else if (mimeType.startsWith("text/") || ext === "txt") {
      return buffer.toString("utf-8");
    } else {
      throw new Error("Unsupported file type. Only PDF, DOCX, and TXT files are supported.");
    }
  }
}
