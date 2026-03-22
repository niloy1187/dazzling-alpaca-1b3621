import React, { useEffect, useRef } from 'react';
import { Loader2, Mic, MessageCircle } from 'lucide-react';

interface VoiceConciergeProps {
  tripName?: string;
  isOnline?: boolean;
}

/**
 * VoiceConcierge Component
 * 
 * Embeds the ElevenLabs ConvAI whitelabeled voice agent for voice-first
 * concierge interactions. Provides seamless voice-to-text conversation
 * with fallback to text chat when needed.
 */
const VoiceConcierge: React.FC<VoiceConciergeProps> = ({ tripName, isOnline = true }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  useEffect(() => {
    // Check if ElevenLabs widget is available
    const checkWidget = () => {
      if ((window as any).ElevenLabsConvAI) {
        setIsLoading(false);
        setHasError(false);
      } else {
        // Retry after a delay
        setTimeout(checkWidget, 500);
      }
    };

    const timer = setTimeout(checkWidget, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!isOnline) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg p-8">
        <div className="text-center">
          <Mic className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-semibold mb-2">Voice Concierge Unavailable</h3>
          <p className="text-muted-foreground">
            You're currently offline. Voice features require an internet connection.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 border-b">
        <div className="flex items-center gap-3 mb-2">
          <Mic className="w-5 h-5" />
          <h2 className="text-xl font-semibold">Voice Concierge</h2>
        </div>
        <p className="text-blue-100 text-sm">
          {tripName ? `Get personalized recommendations for ${tripName}` : 'Talk to your personal travel concierge'}
        </p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-blue-600" />
            <p className="text-muted-foreground">Initializing voice concierge...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {hasError && !isLoading && (
        <div className="flex-1 flex items-center justify-center bg-red-50 p-6">
          <div className="text-center">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 text-red-500" />
            <h3 className="text-lg font-semibold mb-2 text-red-900">Connection Error</h3>
            <p className="text-red-700 mb-4">
              Unable to connect to the voice concierge. Please try refreshing the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )}

      {/* ElevenLabs Widget Container */}
      {!isLoading && !hasError && (
        <div
          ref={containerRef}
          className="flex-1 overflow-hidden"
          dangerouslySetInnerHTML={{
            __html: '<elevenlabs-convai agent-id="agent_0901km4x0x1sez0t04a4ry85yaw2" style="width: 100%; height: 100%; border: none; border-radius: 0;"></elevenlabs-convai>',
          }}
        />
      )}

      {/* Footer Info */}
      <div className="bg-gray-50 border-t px-6 py-4 text-xs text-muted-foreground">
        <p>💡 Tip: Use your voice to ask for restaurant recommendations, booking assistance, or travel tips.</p>
      </div>
    </div>
  );
};

export default VoiceConcierge;
