
export interface FabricationFinding {
  lineContent: string;
  reason: string;
  severity: 'Low' | 'Medium' | 'High';
}

export interface RequiredSkillAnalysis {
  skill: string;
  resumeCount: number;
  recentProjectsCount: number;
  isPresent: boolean;
}

export interface AnalysisResult {
  compatibilityScore: number;
  keyStrengths: string[];
  areasForImprovement: string[];
  keywordOverlap: string[];
  requiredSkillsAnalysis: RequiredSkillAnalysis[];
  fabricationAnalysis: FabricationFinding[];
}
