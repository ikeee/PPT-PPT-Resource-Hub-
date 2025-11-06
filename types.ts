
export interface PPTResource {
  id: string;
  title: string;
  teacher: string;
  subject: string;
  grade: string;
  uploadDate: string;
  summary: string;
  keywords: string[];
  thumbnailUrl: string;
  fileUrl: string; // This would be a link to the actual file on the NAS
}

export interface GeminiAnalysisResult {
  summary: string;
  keywords: string[];
}
