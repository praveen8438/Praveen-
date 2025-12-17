export interface PasswordAnalysis {
  score: number; // 0-5
  strength: 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  length: boolean;
  hasUpper: boolean;
  hasLower: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
}

export interface LocalUrlAnalysis {
  isSuspicious: boolean;
  riskScore: number; // 0-100
  flags: string[];
}

export interface AiUrlAnalysis {
  riskLevel: 'Safe' | 'Low' | 'Medium' | 'High' | 'Critical';
  explanation: string;
  indicators: string[];
}
