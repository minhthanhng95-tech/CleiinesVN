
export enum AppMode {
  CORE = 'CORE',
  SS300 = 'SS300',
  BET = 'BET',
  LAB = 'LAB'
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  mode?: AppMode;
}

export interface AnalysisResult {
  trend: 'T' | 'X' | 'N/A';
  confidence: number;
  reasoning: string;
  dataPoints: number[];
}

export interface APISource {
  id: string;
  name: string;
  url: string;
  type: 'JSON' | 'TEXT' | 'CSV';
  active: boolean;
}
