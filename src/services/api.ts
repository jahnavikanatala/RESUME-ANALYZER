import axios from "axios";

export interface Suggestion {
  priority: string;
  issue: string;
  recommendation: string;
}

export interface SectionAnalysis {
  summary: string;
  experience: string;
  projects: string;
  education: string;
  skills: string;
  certifications: string;
}

export interface AnalysisResponse {
  resumeScore: number;
  atsScore: number;
  overallMatch: number;
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  weakAreas: string[];
  sectionAnalysis: SectionAnalysis;
  keywordMatchPercentage: number;
  missingKeywords: string[];
  grammarIssues: string[];
  suggestions: Suggestion[];
  recommendedImprovements: string[];
  hiringRecommendation: string;
}

const apiClient = axios.create({
  baseURL: "/",
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

export const apiService = {
  /**
   * Sends the resume file and job description to the backend for analysis
   */
  async analyzeResume(file: File, jobDescription: string): Promise<AnalysisResponse> {
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);

    const response = await apiClient.post<AnalysisResponse>("/api/analyse", formData);
    return response.data;
  },
};
