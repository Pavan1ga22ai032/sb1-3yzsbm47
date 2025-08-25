import React from 'react';
import { SatelliteImage } from '../types';
import { Calendar, Cloud, MapPin } from 'lucide-react';

interface ImageComparisonProps {
  beforeImage: SatelliteImage | null;
  afterImage: SatelliteImage | null;
  isLoading: boolean;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({
  beforeImage,
  afterImage,
  isLoading
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Satellite Image Comparison</h2>
        <div className="flex space-x-4">
          <div className="flex-1 bg-gray-200 rounded-lg h-64 animate-pulse"></div>
          <div className="flex-1 bg-gray-200 rounded-lg h-64 animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (!beforeImage || !afterImage) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Satellite Image Comparison</h2>
        <div className="text-center py-8 text-gray-500">
          <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Select a location and date range to view satellite imagery</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Satellite Image Comparison</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Before Image</h3>
          <div className="relative group">
            <img
              src={beforeImage.url}
              alt={`Before - ${beforeImage.location.name}`}
              className="w-full h-64 object-cover rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
            />
            <div className="absolute bottom-2 left-2 right-2 bg-black bg-opacity-75 text-white p-2 rounded">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(beforeImage.date).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Cloud className="w-4 h-4 mr-1" />
                  {beforeImage.cloudCover.toFixed(0)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">After Image</h3>
          <div className="relative group">
            <img
              src={afterImage.url}
              alt={`After - ${afterImage.location.name}`}
              className="w-full h-64 object-cover rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
            />
            <div className="absolute bottom-2 left-2 right-2 bg-black bg-opacity-75 text-white p-2 rounded">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(afterImage.date).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Cloud className="w-4 h-4 mr-1" />
                  {afterImage.cloudCover.toFixed(0)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Location:</strong> {beforeImage.location.name}, {beforeImage.location.state}
        </p>
        <p className="text-sm text-gray-600">
          <strong>Time Span:</strong> {Math.ceil((new Date(afterImage.date).getTime() - new Date(beforeImage.date).getTime()) / (1000 * 60 * 60 * 24))} days
        </p>
      </div>
    </div>
  );
};

export default ImageComparison;