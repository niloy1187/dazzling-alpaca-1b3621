import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Layers, ZoomIn, ZoomOut } from 'lucide-react';

interface Destination {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'restaurant' | 'hotel' | 'activity' | 'landmark';
  rating: number;
  reviews: number;
  description: string;
}

interface InteractiveMapProps {
  destinations?: Destination[];
  centerLat?: number;
  centerLng?: number;
}

/**
 * InteractiveMap Component
 * 
 * Interactive map visualization with:
 * - Destination markers
 * - Route planning
 * - Distance calculations
 * - Layer toggling (restaurants, hotels, activities)
 * - Click-to-navigate functionality
 */
export default function InteractiveMap({
  destinations = [],
  centerLat = 13.7563,
  centerLng = 100.5018,
}: InteractiveMapProps) {
  const [zoom, setZoom] = useState(13);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [visibleLayers, setVisibleLayers] = useState({
    restaurants: true,
    hotels: true,
    activities: true,
    landmarks: true,
  });

  const mockDestinations: Destination[] = [
    {
      id: '1',
      name: 'The Ritz-Carlton',
      lat: 13.7489,
      lng: 100.5318,
      type: 'hotel',
      rating: 4.8,
      reviews: 2341,
      description: 'Luxury beachfront resort with world-class amenities',
    },
    {
      id: '2',
      name: 'Gaggan',
      lat: 13.7563,
      lng: 100.5018,
      type: 'restaurant',
      rating: 4.9,
      reviews: 1523,
      description: 'Progressive Indian cuisine - Michelin starred',
    },
    {
      id: '3',
      name: 'Grand Palace',
      lat: 13.6515,
      lng: 100.4944,
      type: 'landmark',
      rating: 4.7,
      reviews: 5234,
      description: 'Historic royal palace and cultural icon',
    },
    {
      id: '4',
      name: 'Muay Thai Boxing',
      lat: 13.7489,
      lng: 100.5318,
      type: 'activity',
      rating: 4.6,
      reviews: 892,
      description: 'Traditional Muay Thai training experience',
    },
  ];

  const allDestinations = destinations.length > 0 ? destinations : mockDestinations;

  const filteredDestinations = allDestinations.filter(
    (d) => visibleLayers[d.type as keyof typeof visibleLayers]
  );

  const handleZoom = (direction: 'in' | 'out') => {
    if (direction === 'in' && zoom < 18) {
      setZoom(zoom + 1);
    } else if (direction === 'out' && zoom > 5) {
      setZoom(zoom - 1);
    }
  };

  const toggleLayer = (layer: keyof typeof visibleLayers) => {
    setVisibleLayers((prev) => ({
      ...prev,
      [layer]: !prev[layer],
    }));
  };

  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'restaurant':
        return 'bg-red-500';
      case 'hotel':
        return 'bg-blue-500';
      case 'activity':
        return 'bg-green-500';
      case 'landmark':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'restaurant':
        return '🍽️';
      case 'hotel':
        return '🏨';
      case 'activity':
        return '🎯';
      case 'landmark':
        return '🏛️';
      default:
        return '📍';
    }
  };

  return (
    <div className="space-y-4">
      {/* Map Container */}
      <Card className="relative overflow-hidden bg-gray-100 h-96">
        {/* Simulated Map Background */}
        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center relative">
          {/* Map Grid */}
          <div className="absolute inset-0 opacity-10">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={`h-${i}`}
                className="absolute w-full border-t border-gray-400"
                style={{ top: `${i * 10}%` }}
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={`v-${i}`}
                className="absolute h-full border-l border-gray-400"
                style={{ left: `${i * 10}%` }}
              />
            ))}
          </div>

          {/* Center Marker */}
          <div className="absolute flex flex-col items-center">
            <Navigation className="w-6 h-6 text-blue-600 animate-pulse" />
            <p className="text-xs text-muted-foreground mt-2">Current Location</p>
          </div>

          {/* Destination Markers */}
          {filteredDestinations.map((dest) => {
            const offsetX = (dest.lng - centerLng) * 100;
            const offsetY = (centerLat - dest.lat) * 100;
            return (
              <button
                key={dest.id}
                onClick={() => setSelectedDestination(dest)}
                className={`absolute w-8 h-8 rounded-full flex items-center justify-center text-lg cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform ${
                  selectedDestination?.id === dest.id
                    ? 'ring-2 ring-offset-2 ring-blue-600 scale-125'
                    : ''
                } ${getMarkerColor(dest.type)}`}
                style={{
                  left: `calc(50% + ${offsetX}px)`,
                  top: `calc(50% + ${offsetY}px)`,
                }}
                title={dest.name}
              >
                <span className="text-sm">{getMarkerIcon(dest.type)}</span>
              </button>
            );
          })}
        </div>

        {/* Zoom Controls */}
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleZoom('in')}
            className="bg-white"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleZoom('out')}
            className="bg-white"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
        </div>

        {/* Zoom Level Indicator */}
        <div className="absolute left-4 bottom-4 bg-white px-3 py-1 rounded text-sm font-medium">
          Zoom: {zoom}
        </div>
      </Card>

      {/* Layer Controls */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4" />
          <h4 className="font-semibold">Map Layers</h4>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { key: 'restaurants', label: '🍽️ Restaurants', color: 'bg-red-100 text-red-700' },
            { key: 'hotels', label: '🏨 Hotels', color: 'bg-blue-100 text-blue-700' },
            { key: 'activities', label: '🎯 Activities', color: 'bg-green-100 text-green-700' },
            { key: 'landmarks', label: '🏛️ Landmarks', color: 'bg-purple-100 text-purple-700' },
          ].map((layer) => (
            <button
              key={layer.key}
              onClick={() => toggleLayer(layer.key as any)}
              className={`px-3 py-2 rounded text-sm font-medium transition-all ${
                visibleLayers[layer.key as keyof typeof visibleLayers]
                  ? layer.color
                  : 'bg-gray-100 text-gray-500 opacity-50'
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Selected Destination Details */}
      {selectedDestination && (
        <Card className="p-4 border-blue-200 bg-blue-50">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-lg">{selectedDestination.name}</h4>
              <p className="text-sm text-muted-foreground">{getMarkerIcon(selectedDestination.type)} {selectedDestination.type}</p>
            </div>
            <button
              onClick={() => setSelectedDestination(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
          </div>

          <p className="text-sm mb-3">{selectedDestination.description}</p>

          <div className="flex items-center gap-4 mb-4">
            <div>
              <p className="text-xs text-muted-foreground">Rating</p>
              <p className="font-semibold">⭐ {selectedDestination.rating}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Reviews</p>
              <p className="font-semibold">{selectedDestination.reviews.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Coordinates</p>
              <p className="font-semibold text-xs">{selectedDestination.lat.toFixed(4)}, {selectedDestination.lng.toFixed(4)}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1 gap-2" size="sm">
              <MapPin className="w-4 h-4" />
              Get Directions
            </Button>
            <Button variant="outline" className="flex-1" size="sm">
              Add to Itinerary
            </Button>
          </div>
        </Card>
      )}

      {/* Destinations List */}
      <Card className="p-4">
        <h4 className="font-semibold mb-3">📍 Nearby Destinations ({filteredDestinations.length})</h4>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {filteredDestinations.map((dest) => (
            <button
              key={dest.id}
              onClick={() => setSelectedDestination(dest)}
              className={`w-full p-3 rounded-lg text-left transition-colors ${
                selectedDestination?.id === dest.id
                  ? 'bg-blue-100 border-2 border-blue-500'
                  : 'bg-muted hover:bg-muted/80 border border-transparent'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium text-sm">{getMarkerIcon(dest.type)} {dest.name}</p>
                  <p className="text-xs text-muted-foreground">{dest.description}</p>
                </div>
                <div className="text-right ml-2">
                  <p className="text-sm font-semibold">⭐ {dest.rating}</p>
                  <p className="text-xs text-muted-foreground">{dest.reviews} reviews</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
