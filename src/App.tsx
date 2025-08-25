import React, { useState } from 'react';
import { Satellite, Play, Loader } from 'lucide-react';
import LocationSearch from './components/LocationSearch';
import DateSelector from './components/DateSelector';
import SatelliteMap from './components/SatelliteMap';
import ImageComparison from './components/ImageComparison';
import AnalysisResults from './components/AnalysisResults';
import { Location, AnalysisResult } from './types';
import { analyzeLocation } from './services/api';

function App() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [beforeDate, setBeforeDate] = useState<Date | null>(null);
  const [afterDate, setAfterDate] = useState<Date | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const canAnalyze = selectedLocation && beforeDate && afterDate;

  const handleAnalyze = async () => {
    if (!canAnalyze) return;

    setIsAnalyzing(true);
    try {
      const result = await analyzeLocation(
        selectedLocation,
        beforeDate.toISOString(),
        afterDate.toISOString()
      );
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      // You could add error handling UI here
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Satellite className="w-8 h-8 text-green-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  EOS Satellite Analysis Platform
                </h1>
                <p className="text-sm text-gray-600">
                  Environmental Change Detection & AI-Powered Analysis
                </p>
              </div>
            </div>
            
            <button
              onClick={handleAnalyze}
              disabled={!canAnalyze || isAnalyzing}
              className={`px-6 py-2 rounded-lg font-medium transition-all flex items-center ${
                canAnalyze && !isAnalyzing
                  ? 'bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Run Analysis
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Location Search */}
          <div className="lg:col-span-1">
            <LocationSearch
              selectedLocation={selectedLocation}
              onLocationSelect={setSelectedLocation}
            />
          </div>

          {/* Date Selection */}
          <div className="lg:col-span-1">
            <DateSelector
              beforeDate={beforeDate}
              afterDate={afterDate}
              onBeforeDateChange={setBeforeDate}
              onAfterDateChange={setAfterDate}
            />
          </div>

          {/* Map View */}
          <div className="lg:col-span-1">
            <SatelliteMap selectedLocation={selectedLocation} />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Image Comparison */}
          <ImageComparison
            beforeImage={analysisResult?.beforeImage || null}
            afterImage={analysisResult?.afterImage || null}
            isLoading={isAnalyzing}
          />

          {/* Analysis Results */}
          <AnalysisResults
            analysisResult={analysisResult}
            isLoading={isAnalyzing}
          />
        </div>

        {/* Status Info */}
        <div className="mt-6 bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>
              <span className="font-medium">Status:</span> {
                isAnalyzing ? 'Analyzing satellite data...' :
                analysisResult ? 'Analysis complete' :
                canAnalyze ? 'Ready for analysis' : 
                'Select location and date range to begin'
              }
            </div>
            <div className="text-xs">
              Powered by EOS API & Gemini AI
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;