export type SkillCategories = Record<string, string[]>;

export interface ResumeScore {
  resume_score: number;
  details: {
    skills: number;
    education: number;
    experience: number;
    projects: number;
    certifications: number;
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export interface AnalyzeResponse {
  text: string;
  skills: SkillCategories;
  score: ResumeScore;
}

export interface RecommendationItem {
  career_name: string;
  matching_percentage: number;
  salary_range: string;
  required_skills: string[];
  learning_resources: string[];
  matched_skills: string[];
}

export interface RecommendationResponse {
  recommendations: RecommendationItem[];
}

export interface ChatResponse {
  response: string;
}

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

async function handleResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') ?? '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const errorMessage = data?.error || response.statusText || 'Request failed';
    throw new Error(typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage));
  }

  return data as T;
}

export async function uploadResume(file: File): Promise<{ filename: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  });

  return handleResponse<{ message: string; filename: string }>(response);
}

export async function analyzeResume(filename: string): Promise<AnalyzeResponse> {
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename }),
  });

  return handleResponse<AnalyzeResponse>(response);
}

export async function recommendCareers(skills: string[]): Promise<RecommendationResponse> {
  const response = await fetch(`${API_BASE_URL}/recommendation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ skills }),
  });

  return handleResponse<RecommendationResponse>(response);
}

export async function chatWithAi(message: string): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });

  return handleResponse<ChatResponse>(response);
}
