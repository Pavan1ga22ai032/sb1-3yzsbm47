import React from 'react';
import { AnalysisResult } from '../types';
import { AlertTriangle, TrendingDown, TrendingUp, MapPin, Brain, Clock } from 'lucide-react';

interface AnalysisResultsProps {
  analysisResult: AnalysisResult | null;
  isLoading: boolean;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ analysisResult, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
        <div className="space-y-4">
          <div className="bg-gray-200 rounded-lg h-20 animate-pulse"></div>
          <div className="bg-gray-200 rounded-lg h-32 animate-pulse"></div>
          <div className="bg-gray-200 rounded-lg h-16 animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (!analysisResult) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
        <div className="text-center py-8 text-gray-500">
          <Brain className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Run analysis to see environmental change detection results</p>
        </div>
      </div>
    );
  }

  const { changeDetection, aiSummary, proximityAlerts } = analysisResult;
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-700 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-700 bg-orange-50 border-orange-200';
      case 'low': return 'text-yellow-700 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Brain className="w-5 h-5 mr-2 text-purple-600" />
        Analysis Results
      </h2>

      {/* Change Detection Summary */}
      <div className={`mb-6 p-4 rounded-lg border ${getSeverityColor(changeDetection.severity)}`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold flex items-center">
            <TrendingDown className="w-5 h-5 mr-2" />
            Change Detection
          </h3>
          <span className="text-sm font-medium px-2 py-1 rounded-full bg-white bg-opacity-50">
            {changeDetection.severity.toUpperCase()}
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
          <div>
            <p className="text-sm opacity-75">Change Type</p>
            <p className="font-semibold">{changeDetection.changeType}</p>
          </div>
          <div>
            <p className="text-sm opacity-75">Change Percentage</p>
            <p className="font-semibold">{changeDetection.changePercentage.toFixed(2)}%</p>
          </div>
          <div>
            <p className="text-sm opacity-75">Affected Area</p>
            <p className="font-semibold">{changeDetection.affectedArea.toFixed(1)} hectares</p>
          </div>
        </div>
        
        <p className="text-sm">{changeDetection.description}</p>
      </div>

      {/* AI Summary */}
      <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
        <h3 className="font-semibold mb-3 flex items-center text-purple-800">
          <Brain className="w-5 h-5 mr-2" />
          AI Environmental Impact Analysis
        </h3>
        <p className="text-purple-900 leading-relaxed">{aiSummary}</p>
      </div>

      {/* Proximity Alerts */}
      {proximityAlerts.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex items-center text-orange-800">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Proximity Alerts
          </h3>
          <div className="space-y-2">
            {proximityAlerts.map((alert, index) => (
              <div
                key={index}
                className="p-3 bg-orange-50 border border-orange-200 rounded-lg text-orange-800"
              >
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{alert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analysis Metadata */}
      <div className="border-t pt-4">
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          Analysis completed: {new Date().toLocaleString()}
        </div>
        <div className="flex items-center text-sm text-gray-600 mt-1">
          <MapPin className="w-4 h-4 mr-2" />
          Location: {analysisResult.beforeImage.location.name}, {analysisResult.beforeImage.location.state}
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;