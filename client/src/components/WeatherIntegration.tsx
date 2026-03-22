import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Loader2 } from 'lucide-react';

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  feelsLike: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
}

interface DayForecast {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
}

interface WeatherIntegrationProps {
  destination: string;
  latitude?: number;
  longitude?: number;
}

/**
 * WeatherIntegration Component
 * 
 * Real-time weather data and forecasts for travel destinations:
 * - Current weather conditions
 * - 7-day forecast
 * - Packing recommendations based on weather
 * - UV index and sun protection alerts
 * - Weather-based activity suggestions
 */
export default function WeatherIntegration({
  destination,
  latitude,
  longitude,
}: WeatherIntegrationProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<DayForecast[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'current' | 'forecast'>('current');

  useEffect(() => {
    // Simulate fetching weather data
    const mockWeather: WeatherData = {
      location: destination,
      temperature: 28,
      condition: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      visibility: 10,
      feelsLike: 30,
      uvIndex: 7,
      sunrise: '06:15 AM',
      sunset: '06:45 PM',
    };

    const mockForecast: DayForecast[] = [
      { date: 'Today', high: 30, low: 24, condition: 'Sunny', icon: '☀️', precipitation: 0 },
      { date: 'Tomorrow', high: 29, low: 23, condition: 'Cloudy', icon: '☁️', precipitation: 10 },
      { date: 'Wed', high: 27, low: 22, condition: 'Rainy', icon: '🌧️', precipitation: 60 },
      { date: 'Thu', high: 28, low: 23, condition: 'Sunny', icon: '☀️', precipitation: 5 },
      { date: 'Fri', high: 31, low: 25, condition: 'Hot', icon: '🔥', precipitation: 0 },
      { date: 'Sat', high: 30, low: 24, condition: 'Sunny', icon: '☀️', precipitation: 0 },
      { date: 'Sun', high: 29, low: 23, condition: 'Cloudy', icon: '☁️', precipitation: 15 },
    ];

    setWeather(mockWeather);
    setForecast(mockForecast);
    setIsLoading(false);
  }, [destination]);

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
        </div>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card className="p-6 text-center text-muted-foreground">
        <p>Unable to load weather data</p>
      </Card>
    );
  }

  const getPackingRecommendations = () => {
    const recommendations = [];
    if (weather.temperature > 25) {
      recommendations.push('Light, breathable clothing');
      recommendations.push('Sunscreen (SPF 50+)');
      recommendations.push('Hat and sunglasses');
    }
    if (weather.humidity > 70) {
      recommendations.push('Moisture-wicking fabrics');
      recommendations.push('Quick-dry clothes');
    }
    if (forecast.some((f) => f.precipitation > 40)) {
      recommendations.push('Lightweight rain jacket');
      recommendations.push('Waterproof bag');
    }
    if (weather.windSpeed > 15) {
      recommendations.push('Windproof jacket');
    }
    return recommendations;
  };

  const getActivitySuggestions = () => {
    const suggestions = [];
    if (weather.temperature > 20 && weather.temperature < 30 && weather.condition.includes('Sunny')) {
      suggestions.push('Perfect day for outdoor sightseeing');
      suggestions.push('Beach or water activities recommended');
    }
    if (weather.condition.includes('Rainy')) {
      suggestions.push('Indoor attractions: museums, galleries');
      suggestions.push('Spa and wellness activities');
    }
    if (weather.uvIndex > 7) {
      suggestions.push('Seek shade during peak hours (11 AM - 4 PM)');
      suggestions.push('Water-based activities recommended');
    }
    return suggestions;
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === 'current' ? 'default' : 'outline'}
          onClick={() => setActiveTab('current')}
          className="flex-1"
        >
          Current Weather
        </Button>
        <Button
          variant={activeTab === 'forecast' ? 'default' : 'outline'}
          onClick={() => setActiveTab('forecast')}
          className="flex-1"
        >
          7-Day Forecast
        </Button>
      </div>

      {/* Current Weather */}
      {activeTab === 'current' && (
        <div className="space-y-4">
          {/* Main Weather Card */}
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold">{destination}</h3>
                <p className="text-muted-foreground">{weather.condition}</p>
              </div>
              <Sun className="w-12 h-12 text-yellow-500" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-5xl font-bold text-blue-900">{weather.temperature}°C</p>
                <p className="text-sm text-muted-foreground">Feels like {weather.feelsLike}°C</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">Humidity: {weather.humidity}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">Wind: {weather.windSpeed} km/h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">Visibility: {weather.visibility} km</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-white/50 rounded p-2">
                <p className="text-muted-foreground">Sunrise</p>
                <p className="font-semibold">{weather.sunrise}</p>
              </div>
              <div className="bg-white/50 rounded p-2">
                <p className="text-muted-foreground">Sunset</p>
                <p className="font-semibold">{weather.sunset}</p>
              </div>
            </div>
          </Card>

          {/* UV Index Alert */}
          {weather.uvIndex > 6 && (
            <Card className="p-4 bg-orange-50 border-orange-200">
              <p className="font-semibold text-orange-900 mb-2">⚠️ High UV Index ({weather.uvIndex})</p>
              <p className="text-sm text-orange-800">
                Apply sunscreen regularly and seek shade during peak hours (11 AM - 4 PM)
              </p>
            </Card>
          )}

          {/* Packing Recommendations */}
          <Card className="p-4">
            <h4 className="font-semibold mb-3">📦 Packing Recommendations</h4>
            <div className="space-y-2">
              {getPackingRecommendations().map((rec, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  <span className="text-green-600">✓</span>
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Activity Suggestions */}
          <Card className="p-4">
            <h4 className="font-semibold mb-3">🎯 Activity Suggestions</h4>
            <div className="space-y-2">
              {getActivitySuggestions().map((suggestion, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  <span className="text-blue-600">→</span>
                  <span>{suggestion}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* 7-Day Forecast */}
      {activeTab === 'forecast' && (
        <div className="space-y-3">
          {forecast.map((day, idx) => (
            <Card key={idx} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <span className="font-semibold w-16">{day.date}</span>
                  <span className="text-2xl">{day.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium">{day.condition}</p>
                    <p className="text-sm text-muted-foreground">
                      {day.high}° / {day.low}°
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  {day.precipitation > 0 && (
                    <div className="flex items-center gap-1 text-sm text-blue-600">
                      <Droplets className="w-4 h-4" />
                      {day.precipitation}%
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
