export enum ResumeStatus {
  PENDING = 'PENDING',        // Corresponds to "..." or default
  REJECTED = 'REJECTED',      // "不合适"
  INTERVIEWING = 'INTERVIEWING', // "约面中"
  PASSED = 'PASSED',          // "通过面试"
}

export type Priority = 'HIGH' | 'NORMAL' | 'LOW';

export interface ResumeAnalysis {
  keywords: {
    positive: string[];
    negative: string[];
    neutral: string[];
  };
  highlights: string[];
  risks: string[];
  evaluation: string;
  radarData: number[]; // Array of 5-6 values (0-100)
  extractedContent: string;
}

export interface Candidate {
  id: string;
  jobTitle: string;
  name: string;
  gender: string;
  age: string;
  location: string;
  avatarUrl: string;
  tags: string[];
  status: ResumeStatus;
  matchRate: number;       // e.g., 95
  priority: Priority;      // HIGH, NORMAL, LOW
  experience?: string;     // e.g., "3年经验"
  education?: string;      // e.g., "本科"
  lowPriorityReasons?: string[]; // e.g., ["意向不符", "纯电商"]
  analysis?: ResumeAnalysis; // New optional field for detail view
}

export type TabType = 'all' | 'pending' | 'processed';
export type SecondaryFilterType = 'all' | 'high' | 'normal' | 'low';
