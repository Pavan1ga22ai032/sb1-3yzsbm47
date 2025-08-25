export interface Location {
  id: string;
  name: string;
  lat: number;
  lon: number;
  category: 'forest' | 'mining' | 'water' | 'governance';
  state: string;
}

export interface SatelliteImage {
  id: string;
  url: string;
  date: string;
  location: Location;
  cloudCover: number;
}

export interface ChangeDetectionResult {
  changePercentage: number;
  changeType: string;
  affectedArea: number;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface AnalysisResult {
  beforeImage: SatelliteImage;
  afterImage: SatelliteImage;
  changeDetection: ChangeDetectionResult;
  aiSummary: string;
  proximityAlerts: string[];
}