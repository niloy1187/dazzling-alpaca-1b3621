import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Share2,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Link2,
  Users,
  Eye,
  Lock,
  Copy,
  Check,
} from 'lucide-react';

interface ShareableTrip {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  sharedWith: number;
  views: number;
  isPublic: boolean;
  shareLink: string;
}

/**
 * SocialSharing Component
 * 
 * Social sharing features with:
 * - Share to social media
 * - Generate shareable links
 * - Collaborative trip planning
 * - Trip visibility controls
 * - Share analytics
 */
export default function SocialSharing() {
  const [shareableTrips, setShareableTrips] = useState<ShareableTrip[]>([
    {
      id: '1',
      title: 'Bangkok Culinary Adventure',
      description: 'Exploring the best street food and fine dining in Bangkok',
      sharedWith: 12,
      views: 245,
      isPublic: true,
      shareLink: 'palate-pilgrim.com/trips/bangkok-culinary',
    },
    {
      id: '2',
      title: 'Tokyo Food Tour',
      description: 'A journey through Tokyo\'s diverse food scene',
      sharedWith: 8,
      views: 156,
      isPublic: false,
      shareLink: 'palate-pilgrim.com/trips/tokyo-food-tour',
    },
  ]);

  const [selectedTrip, setSelectedTrip] = useState<ShareableTrip | null>(shareableTrips[0]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareMessage, setShareMessage] = useState('');

  const handleCopyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleShareToSocial = (platform: string) => {
    if (!selectedTrip) return;

    const message = `Check out my trip: ${selectedTrip.title} - ${selectedTrip.description}`;
    const url = selectedTrip.shareLink;

    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`,
      instagram: `https://www.instagram.com/`,
      email: `mailto:?subject=${encodeURIComponent(selectedTrip.title)}&body=${encodeURIComponent(message + '\n\n' + url)}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank');
    }
  };

  const handleToggleVisibility = (id: string) => {
    setShareableTrips((prev) =>
      prev.map((trip) =>
        trip.id === id ? { ...trip, isPublic: !trip.isPublic } : trip
      )
    );
  };

  const socialPlatforms = [
    { name: 'Facebook', icon: Facebook, color: 'text-blue-600' },
    { name: 'Twitter', icon: Twitter, color: 'text-sky-500' },
    { name: 'Instagram', icon: Instagram, color: 'text-pink-600' },
    { name: 'Email', icon: Mail, color: 'text-gray-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Share Header */}
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
          <Share2 className="w-6 h-6" />
          Share Your Trips
        </h2>
        <p className="text-muted-foreground">
          Share your travel experiences with friends and family, or make them public for inspiration
        </p>
      </div>

      {/* Trip Selection */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Select a Trip to Share</h3>
        <div className="space-y-2">
          {shareableTrips.map((trip) => (
            <button
              key={trip.id}
              onClick={() => setSelectedTrip(trip)}
              className={`w-full p-3 rounded-lg border-2 text-left transition-colors ${
                selectedTrip?.id === trip.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-muted hover:border-muted-foreground'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium">{trip.title}</p>
                  <p className="text-sm text-muted-foreground">{trip.description}</p>
                </div>
                {trip.isPublic ? (
                  <Eye className="w-4 h-4 text-green-600 flex-shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                )}
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Selected Trip Details */}
      {selectedTrip && (
        <>
          {/* Sharing Options */}
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <h3 className="font-semibold mb-4">Share to Social Media</h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {socialPlatforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <Button
                    key={platform.name}
                    onClick={() => handleShareToSocial(platform.name.toLowerCase())}
                    variant="outline"
                    className="gap-2 h-auto py-3 flex-col"
                  >
                    <Icon className={`w-5 h-5 ${platform.color}`} />
                    <span className="text-xs">{platform.name}</span>
                  </Button>
                );
              })}
            </div>

            {/* Share Message */}
            <div>
              <label className="text-sm font-medium block mb-2">Custom Message</label>
              <textarea
                value={shareMessage}
                onChange={(e) => setShareMessage(e.target.value)}
                placeholder="Add a personal message to your share..."
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={2}
              />
            </div>
          </Card>

          {/* Shareable Link */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Link2 className="w-4 h-4" />
              Shareable Link
            </h3>

            <div className="flex gap-2 mb-4">
              <Input
                value={selectedTrip.shareLink}
                readOnly
                className="bg-muted"
              />
              <Button
                onClick={() => handleCopyLink(selectedTrip.shareLink)}
                className="gap-2"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>

            {/* Visibility Control */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                {selectedTrip.isPublic ? (
                  <>
                    <Eye className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-sm">Public Trip</p>
                      <p className="text-xs text-muted-foreground">Anyone can view this trip</p>
                    </div>
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-sm">Private Trip</p>
                      <p className="text-xs text-muted-foreground">Only invited people can view</p>
                    </div>
                  </>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleToggleVisibility(selectedTrip.id)}
              >
                {selectedTrip.isPublic ? 'Make Private' : 'Make Public'}
              </Button>
            </div>
          </Card>

          {/* Share Analytics */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Share Analytics
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-muted-foreground">Shared With</p>
                <p className="text-3xl font-bold text-blue-900">{selectedTrip.sharedWith}</p>
                <p className="text-xs text-blue-700 mt-1">people</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-3xl font-bold text-green-900">{selectedTrip.views}</p>
                <p className="text-xs text-green-700 mt-1">views</p>
              </div>
            </div>

            {/* Engagement Stats */}
            <div className="mt-4 space-y-2">
              <div className="flex justify-between items-center p-2 bg-muted rounded">
                <span className="text-sm">Average engagement</span>
                <span className="font-semibold">
                  {Math.round((selectedTrip.views / selectedTrip.sharedWith) * 100) / 100} views/share
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded">
                <span className="text-sm">Share rate</span>
                <span className="font-semibold">
                  {Math.round((selectedTrip.sharedWith / selectedTrip.views) * 100)}%
                </span>
              </div>
            </div>
          </Card>

          {/* Collaborative Features */}
          <Card className="p-6 bg-purple-50 border-purple-200">
            <h3 className="font-semibold mb-4">👥 Collaborative Features</h3>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-white rounded">
                <span className="text-lg">📧</span>
                <div>
                  <p className="font-medium text-sm">Invite Collaborators</p>
                  <p className="text-xs text-muted-foreground">
                    Invite friends to plan and edit this trip together
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white rounded">
                <span className="text-lg">💬</span>
                <div>
                  <p className="font-medium text-sm">Trip Comments</p>
                  <p className="text-xs text-muted-foreground">
                    Friends can leave comments and suggestions on your itinerary
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white rounded">
                <span className="text-lg">⭐</span>
                <div>
                  <p className="font-medium text-sm">Ratings & Reviews</p>
                  <p className="text-xs text-muted-foreground">
                    Get feedback on your trip recommendations
                  </p>
                </div>
              </div>
            </div>

            <Button className="w-full mt-4 gap-2">
              <Users className="w-4 h-4" />
              Invite Collaborators
            </Button>
          </Card>
        </>
      )}

      {/* Tips */}
      <Card className="p-4 bg-amber-50 border-amber-200">
        <h4 className="font-semibold mb-2">💡 Sharing Tips</h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>✓ Make trips public to inspire other travelers</li>
          <li>✓ Share specific itineraries with travel companions</li>
          <li>✓ Use custom messages to add personal context</li>
          <li>✓ Monitor analytics to see which trips resonate most</li>
        </ul>
      </Card>
    </div>
  );
}
