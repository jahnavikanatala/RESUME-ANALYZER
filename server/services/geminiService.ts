import { GoogleGenAI, Type } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined. Please configure it in the AI Studio Settings > Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

export class GeminiService {
  /**
   * Analyzes resume text against a job description
   */
  static async analyzeResume(resumeText: string, jobDescription: string): Promise<any> {
    const ai = getGeminiClient();

    const systemInstruction = `You are an expert resume parser, HR consultant, and ATS (Applicant Tracking System) optimizer.
Your task is to analyze the provided resume text against the provided job description and return a comprehensive analysis in JSON format.
Be honest, critical, constructive, and highly accurate. Analyze formatting, skills overlap, experience, projects, education, spelling, and ATS keyword optimization.
Return a valid JSON object matching the provided schema. Do not return markdown, do not include code fences or extra text outside of the JSON object.`;

    const prompt = `
=== JOB DESCRIPTION ===
${jobDescription}

=== RESUME TEXT ===
${resumeText}

Please perform a thorough comparison and analysis.
Generate scores, skills gap analysis, strengths, weak areas, section-by-section critiques, missing keywords, and actionable prioritized improvements.
`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        resumeScore: { type: Type.INTEGER, description: "Overall rating of the resume from 0 to 100." },
        atsScore: { type: Type.INTEGER, description: "ATS (Applicant Tracking System) compatibility score from 0 to 100." },
        overallMatch: { type: Type.INTEGER, description: "Alignment percentage between the resume and job description from 0 to 100." },
        matchedSkills: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of technical or soft skills found in both the resume and job description."
        },
        missingSkills: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of skills requested in the job description but not found in the resume."
        },
        strengths: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Key professional highlights, achievements, or formatting strengths."
        },
        weakAreas: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Areas where the resume is lacking (e.g., impact metrics, clarity, specific qualifications)."
        },
        sectionAnalysis: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Detailed analysis and critique of the resume's summary or objective statement." },
            experience: { type: Type.STRING, description: "Detailed analysis and critique of the work experience section." },
            projects: { type: Type.STRING, description: "Detailed analysis and critique of the projects section." },
            education: { type: Type.STRING, description: "Detailed analysis and critique of the education section." },
            skills: { type: Type.STRING, description: "Detailed analysis and critique of the skills section." },
            certifications: { type: Type.STRING, description: "Detailed analysis and critique of certifications or other sections." }
          },
          required: ["summary", "experience", "projects", "education", "skills", "certifications"]
        },
        keywordMatchPercentage: { type: Type.INTEGER, description: "Percentage of job description keywords found in the resume from 0 to 100." },
        missingKeywords: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Important keywords/phrases from the job description that are missing from the resume."
        },
        grammarIssues: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Spelling, grammatical, or awkward phrasing issues identified in the resume text."
        },
        suggestions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              priority: { type: Type.STRING, description: "Priority level: High, Medium, or Low" },
              issue: { type: Type.STRING, description: "The identified issue or gap in the resume." },
              recommendation: { type: Type.STRING, description: "Actionable step to fix the issue." }
            },
            required: ["priority", "issue", "recommendation"]
          }
        },
        recommendedImprovements: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "A bulleted list of clear recommended improvements for the candidate to make."
        },
        hiringRecommendation: {
          type: Type.STRING,
          description: "Final comprehensive decision and recommendation (e.g. Strong Fit, Good Match with Minor Gaps, or Not Recommended)."
        }
      },
      required: [
        "resumeScore",
        "atsScore",
        "overallMatch",
        "matchedSkills",
        "missingSkills",
        "strengths",
        "weakAreas",
        "sectionAnalysis",
        "keywordMatchPercentage",
        "missingKeywords",
        "grammarIssues",
        "suggestions",
        "recommendedImprovements",
        "hiringRecommendation"
      ]
    };

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.1, // low temperature for analytical consistency
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("Received empty response from Gemini API.");
      }

      const parsedJSON = JSON.parse(text.trim());
      return parsedJSON;
    } catch (error: any) {
      console.error("Gemini analysis failed:", error);
      throw new Error(`Gemini analysis failed: ${error.message}`);
    }
  }
}
