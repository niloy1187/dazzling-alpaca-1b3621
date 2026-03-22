import React, { useState } from 'react';
import { useRoute } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2, ArrowLeft, Briefcase, Mic, MapPin, Clock } from 'lucide-react';
import VoiceConcierge from '@/components/VoiceConcierge';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

type TabType = 'overview' | 'itinerary' | 'bookings' | 'packing' | 'concierge';

/**
 * EnhancedTripDetail Component
 * 
 * Comprehensive trip management page with:
 * - Trip overview and details
 * - Itinerary timeline
 * - Booking management
 * - Packing list
 * - Voice-first AI concierge (ElevenLabs)
 */
export default function EnhancedTripDetail() {
  const [, params] = useRoute('/trip/:tripId');
  const tripId = params?.tripId ? parseInt(params.tripId) : null;
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const isOnline = useOnlineStatus();

  const { data: trip, isLoading, error } = trpc.trips.get.useQuery(
    { tripId: tripId! },
    { enabled: !!tripId }
  );

  const { data: itinerary = [] } = trpc.itinerary.list.useQuery(
    { tripId: tripId! },
    { enabled: !!tripId }
  );

  const { data: bookings = [] } = trpc.bookings.list.useQuery(
    { tripId: tripId! },
    { enabled: !!tripId }
  );

  const { data: packingList = [] } = trpc.packingList.list.useQuery(
    { tripId: tripId! },
    { enabled: !!tripId }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md">
          <h2 className="text-xl font-semibold mb-2">Trip Not Found</h2>
          <p className="text-muted-foreground mb-4">
            We couldn't find the trip you're looking for.
          </p>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </Card>
      </div>
    );
  }

  const tabs: Array<{ id: TabType; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'itinerary', label: 'Itinerary', icon: <Clock className="w-4 h-4" /> },
    { id: 'bookings', label: 'Bookings', icon: <MapPin className="w-4 h-4" /> },
    { id: 'packing', label: 'Packing', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'concierge', label: 'Voice Concierge', icon: <Mic className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{trip.name}</h1>
              <p className="text-sm text-muted-foreground">{trip.dateRange}</p>
            </div>
          </div>
          {!isOnline && (
            <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
              Offline Mode
            </div>
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 md:col-span-2">
              <h2 className="text-lg font-semibold mb-4">Trip Details</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Destination</p>
                  <p className="text-base font-medium">{trip.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Dates</p>
                  <p className="text-base font-medium">{trip.dateRange}</p>
                </div>
                {trip.description && (
                  <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="text-base">{trip.description}</p>
                  </div>
                )}
              </div>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Itinerary Items</span>
                  <span className="font-semibold">{itinerary.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bookings</span>
                  <span className="font-semibold">{bookings.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Packing Items</span>
                  <span className="font-semibold">{packingList.length}</span>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Itinerary Tab */}
        {activeTab === 'itinerary' && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Itinerary</h2>
            {itinerary.length > 0 ? (
              <div className="space-y-4">
                {itinerary.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.location}</p>
                      <p className="text-sm mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No itinerary items yet</p>
            )}
          </Card>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Bookings</h2>
            {bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{booking.type}</h3>
                        <p className="text-sm text-muted-foreground">
                          Confirmation: {booking.confirmationNumber}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'confirmed'
                            ? 'bg-green-100 text-green-800'
                            : booking.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No bookings yet</p>
            )}
          </Card>
        )}

        {/* Packing Tab */}
        {activeTab === 'packing' && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Packing List</h2>
            {packingList.length > 0 ? (
              <div className="space-y-2">
                {packingList.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={item.packed === 1}
                      className="w-5 h-5 rounded"
                    />
                    <span className={item.packed === 1 ? 'line-through text-muted-foreground' : ''}>
                      {item.text}
                    </span>
                    <span className="ml-auto text-xs text-muted-foreground">{item.category}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No packing items yet</p>
            )}
          </Card>
        )}

        {/* Voice Concierge Tab */}
        {activeTab === 'concierge' && (
          <div className="h-[600px]">
            <VoiceConcierge tripName={trip.name} isOnline={isOnline} />
          </div>
        )}
      </div>
    </div>
  );
}
