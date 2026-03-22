import React, { useState } from 'react';
import { Loader2, Sparkles, MapPin, DollarSign, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';

interface AIRecommendationsProps {
  tripName: string;
  destination: string;
  dateRange: string;
}

interface Recommendation {
  title: string;
  description: string;
  type: 'restaurant' | 'activity' | 'hotel';
  price?: string;
  duration?: string;
  rating?: number;
}

/**
 * AIRecommendations Component
 * 
 * Generates personalized travel recommendations using LLM
 * for restaurants, activities, and accommodations based on
 * trip details and user preferences.
 */
export default function AIRecommendations({
  tripName,
  destination,
  dateRange,
}: AIRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerateRecommendations = async () => {
    setIsLoading(true);
    try {
      // Call the concierge chat to generate recommendations
      const prompt = `Generate 3-5 personalized travel recommendations for a trip to ${destination} (${dateRange}). 
      Focus on: 1) Best local restaurants, 2) Must-do activities, 3) Unique experiences.
      Format as JSON array with objects containing: title, description, type (restaurant/activity/hotel), price, duration, rating.`;

      // This would call your LLM service through the backend
      // For now, we'll use mock data
      const mockRecommendations: Recommendation[] = [
        {
          title: 'Street Food Walking Tour',
          description: 'Explore local street food markets and hidden culinary gems',
          type: 'activity',
          duration: '3 hours',
          price: '$25-40',
          rating: 4.8,
        },
        {
          title: 'Sunset Temple Visit',
          description: 'Visit ancient temples during golden hour for stunning photography',
          type: 'activity',
          duration: '2 hours',
          price: 'Free',
          rating: 4.9,
        },
        {
          title: 'Local Market Experience',
          description: 'Immerse yourself in vibrant local markets with a guide',
          type: 'activity',
          duration: '2.5 hours',
          price: '$30-50',
          rating: 4.7,
        },
      ];

      setRecommendations(mockRecommendations);
      setHasGenerated(true);
    } catch (error) {
      console.error('Failed to generate recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold">AI Recommendations</h2>
        </div>
        {!hasGenerated && (
          <Button
            onClick={handleGenerateRecommendations}
            disabled={isLoading}
            className="gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate
              </>
            )}
          </Button>
        )}
      </div>

      {!hasGenerated && !isLoading && (
        <div className="text-center py-8 text-muted-foreground">
          <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p>Click "Generate" to get personalized recommendations for {tripName}</p>
        </div>
      )}

      {isLoading && (
        <div className="text-center py-8">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-blue-600" />
          <p className="text-muted-foreground">Generating personalized recommendations...</p>
        </div>
      )}

      {hasGenerated && recommendations.length > 0 && (
        <div className="space-y-4">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-base">{rec.title}</h3>
                {rec.rating && (
                  <span className="text-sm font-medium text-yellow-600">★ {rec.rating}</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                {rec.duration && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {rec.duration}
                  </div>
                )}
                {rec.price && (
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    {rec.price}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {rec.type}
                </div>
              </div>
            </div>
          ))}
          <Button
            variant="outline"
            className="w-full mt-4"
            onClick={() => setHasGenerated(false)}
          >
            Generate New Recommendations
          </Button>
        </div>
      )}
    </Card>
  );
}
