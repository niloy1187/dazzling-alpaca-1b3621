import React, { useState } from 'react';
import { Loader2, Sparkles, Plus, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface ItineraryItem {
  id: string;
  day: number;
  time: string;
  title: string;
  location: string;
  description: string;
  type: 'flight' | 'hotel' | 'activity' | 'restaurant';
  duration: string;
}

interface AIItineraryGeneratorProps {
  destination: string;
  dateRange: string;
  interests?: string[];
  onItemsGenerated?: (items: ItineraryItem[]) => void;
}

/**
 * AIItineraryGenerator Component
 * 
 * AI-powered itinerary generation that creates personalized
 * travel plans based on destination, dates, and user interests.
 */
export default function AIItineraryGenerator({
  destination,
  dateRange,
  interests = [],
  onItemsGenerated,
}: AIItineraryGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedItems, setGeneratedItems] = useState<ItineraryItem[]>([]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [showForm, setShowForm] = useState(true);

  const handleGenerateItinerary = async () => {
    setIsGenerating(true);
    try {
      // Mock AI-generated itinerary
      const mockItems: ItineraryItem[] = [
        {
          id: '1',
          day: 1,
          time: '10:00 AM',
          title: 'Arrival & Check-in',
          location: destination,
          description: 'Arrive at the airport and transfer to your hotel',
          type: 'hotel',
          duration: '2 hours',
        },
        {
          id: '2',
          day: 1,
          time: '1:00 PM',
          title: 'Lunch at Local Market',
          location: `${destination} Market`,
          description: 'Explore local cuisine at the famous street market',
          type: 'restaurant',
          duration: '1.5 hours',
        },
        {
          id: '3',
          day: 1,
          time: '4:00 PM',
          title: 'City Walking Tour',
          location: destination,
          description: 'Guided tour of the city center and main attractions',
          type: 'activity',
          duration: '3 hours',
        },
        {
          id: '4',
          day: 2,
          time: '9:00 AM',
          title: 'Temple Visit',
          location: `${destination} Temple District`,
          description: 'Visit ancient temples and learn about local culture',
          type: 'activity',
          duration: '4 hours',
        },
        {
          id: '5',
          day: 2,
          time: '2:00 PM',
          title: 'Dinner at Fine Dining',
          location: `${destination} Restaurant`,
          description: 'Experience upscale local cuisine with a view',
          type: 'restaurant',
          duration: '2 hours',
        },
      ];

      setGeneratedItems(mockItems);
      if (onItemsGenerated) {
        onItemsGenerated(mockItems);
      }
      setShowForm(false);
    } finally {
      setIsGenerating(false);
    }
  };

  const groupedByDay = generatedItems.reduce(
    (acc, item) => {
      if (!acc[item.day]) {
        acc[item.day] = [];
      }
      acc[item.day].push(item);
      return acc;
    },
    {} as Record<number, ItineraryItem[]>
  );

  return (
    <div className="space-y-6">
      {showForm && (
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            Generate AI Itinerary
          </h3>

          <div className="space-y-4 mb-4">
            <div>
              <label className="text-sm font-medium block mb-2">Destination</label>
              <Input value={destination} disabled className="bg-muted" />
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Dates</label>
              <Input value={dateRange} disabled className="bg-muted" />
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">
                Special Requests (Optional)
              </label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="E.g., 'I love food, want to try local restaurants', 'Adventure activities preferred', etc."
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Your Interests</label>
              <div className="flex flex-wrap gap-2">
                {['Food', 'Culture', 'Adventure', 'Relaxation', 'Shopping', 'Nightlife'].map(
                  (interest) => (
                    <button
                      key={interest}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        interests.includes(interest)
                          ? 'bg-blue-600 text-white'
                          : 'bg-muted text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {interest}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <Button
            onClick={handleGenerateItinerary}
            disabled={isGenerating}
            className="w-full gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating Itinerary...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Itinerary
              </>
            )}
          </Button>
        </Card>
      )}

      {generatedItems.length > 0 && (
        <>
          {/* Generated Itinerary */}
          <div className="space-y-6">
            {Object.entries(groupedByDay)
              .sort(([dayA], [dayB]) => parseInt(dayA) - parseInt(dayB))
              .map(([day, items]) => (
                <Card key={day} className="p-6">
                  <h3 className="font-semibold mb-4">Day {day}</h3>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            {item.type === 'restaurant' ? (
                              <span className="text-xl">🍽️</span>
                            ) : item.type === 'activity' ? (
                              <MapPin className="w-6 h-6 text-blue-600" />
                            ) : item.type === 'hotel' ? (
                              <span className="text-xl">🏨</span>
                            ) : (
                              <span className="text-xl">✈️</span>
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-semibold">{item.title}</h4>
                            <span className="text-sm text-muted-foreground">{item.time}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{item.location}</p>
                          <p className="text-sm mb-2">{item.description}</p>
                          <div className="flex gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {item.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setGeneratedItems([]);
                setShowForm(true);
                setCustomPrompt('');
              }}
            >
              Generate New Itinerary
            </Button>
            <Button className="flex-1 gap-2">
              <Plus className="w-4 h-4" />
              Save to Trip
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
