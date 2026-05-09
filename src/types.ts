export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salaryRange?: string;
  url?: string;
  status: 'pending' | 'applied' | 'interviewing' | 'offered' | 'rejected';
  scores: JobScores;
  analysis?: StrategicAnalysis;
  linkedinData?: CompanyIntelligence;
  createdAt: string;
}

export interface JobScores {
  verticalDepth: number; // 0-100 (Energy/Grid/Infra)
  horizontalBreadth: number; // 0-100 (Policy/AI/Strategy)
  financialComplexity: number; // 0-100 (CFA/CPA level)
  companyGrowth: number; // 0-100 (Layer B signals)
  careerCompounding: number; // 0-100 (Alignment)
  overall: number;
}

export interface StrategicAnalysis {
  roleComparison: string;
  gapAnalysis: string;
  forceAssessment: {
    focalPoint: string;
    opportunities: string;
    risks: string;
    capabilities: string;
    execution: string;
  };
  preparationSteps: string[];
}

export interface CompanyIntelligence {
  followerGrowth: number;
  engagementRate: number;
  newsSentiment: number;
}
