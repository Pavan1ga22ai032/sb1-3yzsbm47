import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Location } from '../types';
import { locations, getCategoryIcon, getCategoryName } from '../data/locations';

interface LocationSearchProps {
  selectedLocation: Location | null;
  onLocationSelect: (location: Location) => void;
}

const LocationSearch: React.FC<LocationSearchProps> = ({
  selectedLocation,
  onLocationSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'forest', 'mining', 'water', 'governance'];

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.state.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || location.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Search className="w-5 h-5 mr-2 text-green-600" />
        Location Search
      </h2>

      <div className="mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'All' : `${getCategoryIcon(category)} ${getCategoryName(category)}`}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {filteredLocations.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No locations found</p>
        ) : (
          <div className="space-y-2">
            {filteredLocations.map(location => (
              <div
                key={location.id}
                onClick={() => onLocationSelect(location)}
                className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                  selectedLocation?.id === location.id
                    ? 'bg-green-50 border-green-300'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-xl mr-3">
                      {getCategoryIcon(location.category)}
                    </span>
                    <div>
                      <h3 className="font-medium text-gray-900">{location.name}</h3>
                      <p className="text-sm text-gray-600">{location.state}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-1" />
                    {location.lat.toFixed(3)}, {location.lon.toFixed(3)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedLocation && (
        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <h3 className="font-medium text-green-800">Selected Location</h3>
          <p className="text-green-700">
            {getCategoryIcon(selectedLocation.category)} {selectedLocation.name}, {selectedLocation.state}
          </p>
          <p className="text-sm text-green-600 mt-1">
            Coordinates: {selectedLocation.lat.toFixed(4)}, {selectedLocation.lon.toFixed(4)}
          </p>
        </div>
      )}
    </div>
  );
};

export default LocationSearch;