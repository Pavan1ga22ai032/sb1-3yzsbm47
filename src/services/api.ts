import axios from 'axios';
import { SatelliteImage, ChangeDetectionResult, AnalysisResult, Location } from '../types';

// API Configuration - Replace with your actual EOS API key
const EOS_API_KEY = process.env.VITE_EOS_API_KEY || "your-eos-api-key-here";
const EOS_BASE_URL = "https://api-connect.eos.com/api/";
const AI_API_KEY = process.env.VITE_GEMINI_API_KEY || "your-gemini-api-key-here";
const MODEL_NAME = "gemini-2.0-flash";

const eosApi = axios.create({
  baseURL: EOS_BASE_URL,
  headers: {
    'Authorization': `Bearer ${EOS_API_KEY}`,
    'Content-Type': 'application/json'
  }
});

const geminiApi = axios.create({
  baseURL: 'https://generativelanguage.googleapis.com/v1beta/models/',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const searchSatelliteImages = async (
  location: Location,
  startDate: string,
  endDate: string
): Promise<SatelliteImage[]> => {
  // Check if API key is configured
  if (!EOS_API_KEY || EOS_API_KEY === "your-eos-api-key-here") {
    console.warn('EOS API key not configured, using mock data');
    return generateMockImages(location, startDate, endDate);
  }

  try {
    const response = await eosApi.post('/lms/search/v2', {
      geometry: {
        type: "Point",
        coordinates: [location.lon, location.lat]
      },
      filters: {
        date_from: startDate,
        date_to: endDate,
        cloud_cover_max: 30,
        limit: 10
      }
    });

    // Mock response structure - adjust based on actual EOS API response
    return response.data.features.map((feature: any, index: number) => ({
      id: feature.id || `img_${index}`,
      url: feature.properties.preview || `https://via.placeholder.com/512x512?text=Satellite+Image+${index + 1}`,
      date: feature.properties.datetime || new Date().toISOString(),
      location,
      cloudCover: feature.properties.cloud_cover || Math.random() * 30
    }));
  } catch (error) {
    console.warn('EOS API request failed, using mock data:', error);
    // Return mock data when API fails
    return generateMockImages(location, startDate, endDate);
  }
};

const generateMockImages = (location: Location, startDate: string, endDate: string): SatelliteImage[] => {
  return [
    {
      id: `mock_before_${location.id}`,
      url: `https://images.pexels.com/photos/87009/earth-soil-creep-moon-87009.jpeg?auto=compress&cs=tinysrgb&w=512&h=512&fit=crop`,
      date: startDate,
      location,
      cloudCover: Math.random() * 20
    },
    {
      id: `mock_after_${location.id}`,
      url: `https://images.pexels.com/photos/355288/pexels-photo-355288.jpeg?auto=compress&cs=tinysrgb&w=512&h=512&fit=crop`,
      date: endDate,
      location,
      cloudCover: Math.random() * 20
    }
  ];
};

export const performChangeDetection = (
  beforeImage: SatelliteImage,
  afterImage: SatelliteImage
): ChangeDetectionResult => {
  // Mock change detection logic
  const changeTypes = ['Deforestation', 'Urban expansion', 'Water level change', 'Mining activity', 'Agricultural change'];
  const changeType = changeTypes[Math.floor(Math.random() * changeTypes.length)];
  const changePercentage = Math.random() * 25;
  
  return {
    changePercentage,
    changeType,
    affectedArea: changePercentage * 100,
    severity: changePercentage > 15 ? 'high' : changePercentage > 8 ? 'medium' : 'low',
    description: `${changeType} detected with ${changePercentage.toFixed(2)}% area change between ${beforeImage.date.split('T')[0]} and ${afterImage.date.split('T')[0]}`
  };
};

export const generateAISummary = async (
  location: Location,
  changeDetection: ChangeDetectionResult,
  beforeDate: string,
  afterDate: string
): Promise<string> => {
  // Check if API key is configured
  if (!AI_API_KEY || AI_API_KEY === "your-gemini-api-key-here") {
    console.warn('Gemini API key not configured, using fallback summary');
    return generateFallbackSummary(location, changeDetection, beforeDate, afterDate);
  }

  const prompt = `Analyze satellite imagery changes for ${location.name}, ${location.state}. 
    Change detected: ${changeDetection.changeType}
    Change percentage: ${changeDetection.changePercentage.toFixed(2)}%
    Affected area: ${changeDetection.affectedArea.toFixed(2)} hectares
    Time period: ${beforeDate} to ${afterDate}
    Location category: ${location.category}
    
    Provide a concise environmental impact summary in 2-3 sentences.`;

  try {
    const response = await geminiApi.post(`${MODEL_NAME}:generateContent?key=${AI_API_KEY}`, {
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    });

    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.warn('Gemini API request failed, using fallback summary:', error);
    return generateFallbackSummary(location, changeDetection, beforeDate, afterDate);
  }
};

const generateFallbackSummary = (
  location: Location,
  changeDetection: ChangeDetectionResult,
  beforeDate: string,
  afterDate: string
): string => {
  return `Environmental monitoring detected ${changeDetection.changeType.toLowerCase()} in ${location.name}, ${location.state}. The affected area shows ${changeDetection.changePercentage.toFixed(1)}% change between ${beforeDate.split('T')[0]} and ${afterDate.split('T')[0]}, indicating ${changeDetection.severity} severity environmental impact requiring attention.`;
};

export const analyzeLocation = async (
  location: Location,
  beforeDate: string,
  afterDate: string
): Promise<AnalysisResult> => {
  const images = await searchSatelliteImages(location, beforeDate, afterDate);
  const beforeImage = images[0];
  const afterImage = images[images.length - 1];
  
  const changeDetection = performChangeDetection(beforeImage, afterImage);
  const aiSummary = await generateAISummary(location, changeDetection, beforeDate, afterDate);
  
  const proximityAlerts = generateProximityAlerts(location, changeDetection);
  
  return {
    beforeImage,
    afterImage,
    changeDetection,
    aiSummary,
    proximityAlerts
  };
};

const generateProximityAlerts = (location: Location, change: ChangeDetectionResult): string[] => {
  const alerts = [];
  
  if (change.severity === 'high') {
    alerts.push(`High-severity ${change.changeType.toLowerCase()} detected in ${location.name}`);
  }
  
  if (location.category === 'forest' && change.changeType.includes('Deforestation')) {
    alerts.push('Protected forest area showing significant canopy loss');
  }
  
  if (location.category === 'mining' && change.changeType.includes('Mining')) {
    alerts.push('Potential illegal mining activity detected');
  }
  
  if (location.category === 'water' && change.changeType.includes('Water')) {
    alerts.push('Critical water body level changes observed');
  }
  
  return alerts;
};