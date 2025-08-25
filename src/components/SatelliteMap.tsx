import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { LatLngTuple, icon } from 'leaflet';
import { Location } from '../types';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
const defaultIcon = icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapUpdaterProps {
  center: LatLngTuple;
  zoom: number;
}

const MapUpdater: React.FC<MapUpdaterProps> = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  
  return null;
};

interface SatelliteMapProps {
  selectedLocation: Location | null;
  className?: string;
}

const SatelliteMap: React.FC<SatelliteMapProps> = ({ selectedLocation, className = "" }) => {
  const defaultCenter: LatLngTuple = [20.5937, 78.9629]; // Center of India
  const defaultZoom = 5;

  const center: LatLngTuple = selectedLocation 
    ? [selectedLocation.lat, selectedLocation.lon] 
    : defaultCenter;
  
  const zoom = selectedLocation ? 12 : defaultZoom;

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
      <div className="p-4 bg-gray-50 border-b">
        <h2 className="text-xl font-semibold flex items-center">
          🗺️ Satellite Map View
        </h2>
        {selectedLocation && (
          <p className="text-gray-600 mt-1">
            Viewing: {selectedLocation.name}, {selectedLocation.state}
          </p>
        )}
      </div>
      
      <div className="h-96">
        <MapContainer
          center={center}
          zoom={zoom}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
          />
          
          <MapUpdater center={center} zoom={zoom} />
          
          {selectedLocation && (
            <Marker
              position={[selectedLocation.lat, selectedLocation.lon]}
              icon={defaultIcon}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-semibold">{selectedLocation.name}</h3>
                  <p className="text-sm text-gray-600">{selectedLocation.state}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedLocation.lat.toFixed(4)}, {selectedLocation.lon.toFixed(4)}
                  </p>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default SatelliteMap;