import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Share2, Download, Image as ImageIcon, MessageSquare } from 'lucide-react';

interface Memory {
  id: string;
  type: 'photo' | 'note' | 'rating';
  content: string;
  date: string;
  location?: string;
  likes: number;
  liked: boolean;
}

interface PostTripMemoriesProps {
  tripName: string;
  memories?: Memory[];
  onMemoryAdded?: (memory: Memory) => void;
}

/**
 * PostTripMemories Component
 * 
 * Post-trip features for:
 * - Sharing trip memories and photos
 * - Creating trip recaps
 * - Generating postcards
 * - Collecting feedback and ratings
 * - Exporting trip summaries
 */
export default function PostTripMemories({
  tripName,
  memories = [],
  onMemoryAdded,
}: PostTripMemoriesProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'note' as 'photo' | 'note' | 'rating',
    content: '',
    location: '',
  });

  const handleAddMemory = () => {
    if (formData.content.trim()) {
      const newMemory: Memory = {
        id: Date.now().toString(),
        ...formData,
        date: new Date().toLocaleDateString(),
        likes: 0,
        liked: false,
      };
      if (onMemoryAdded) {
        onMemoryAdded(newMemory);
      }
      setFormData({
        type: 'note',
        content: '',
        location: '',
      });
      setShowForm(false);
    }
  };

  const handleLike = (id: string) => {
    // Handle like action
    console.log('Liked memory:', id);
  };

  const handleShare = (id: string) => {
    // Handle share action
    const memory = memories.find((m) => m.id === id);
    if (memory && navigator.share) {
      navigator.share({
        title: `Memory from ${tripName}`,
        text: memory.content,
      });
    }
  };

  const getMemoryIcon = (type: string) => {
    switch (type) {
      case 'photo':
        return '📸';
      case 'note':
        return '📝';
      case 'rating':
        return '⭐';
      default:
        return '💭';
    }
  };

  return (
    <div className="space-y-6">
      {/* Trip Summary Card */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="font-semibold text-lg mb-4">Trip Summary: {tripName}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{memories.length}</p>
            <p className="text-sm text-muted-foreground">Memories Saved</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-pink-600">4.8</p>
            <p className="text-sm text-muted-foreground">Trip Rating</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">12</p>
            <p className="text-sm text-muted-foreground">Days Traveled</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button className="flex-1 gap-2">
            <Download className="w-4 h-4" />
            Download Trip Recap
          </Button>
          <Button variant="outline" className="flex-1 gap-2">
            <Share2 className="w-4 h-4" />
            Share Trip
          </Button>
        </div>
      </Card>

      {/* Add Memory Button */}
      <Button onClick={() => setShowForm(!showForm)} className="w-full gap-2">
        <MessageSquare className="w-4 h-4" />
        {showForm ? 'Cancel' : 'Add Memory'}
      </Button>

      {/* Add Memory Form */}
      {showForm && (
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Save a Memory</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium block mb-2">Type</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'photo', label: '📸 Photo' },
                  { value: 'note', label: '📝 Note' },
                  { value: 'rating', label: '⭐ Rating' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFormData({ ...formData, type: option.value as any })}
                    className={`p-3 rounded-lg border-2 transition-colors text-sm font-medium ${
                      formData.type === option.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-muted hover:border-muted-foreground'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Location (Optional)</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Where was this memory?"
                className="w-full px-3 py-2 border rounded-md text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">
                {formData.type === 'photo'
                  ? 'Photo Caption'
                  : formData.type === 'rating'
                    ? 'Trip Feedback'
                    : 'Memory Note'}
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Share your memory..."
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={3}
              />
            </div>

            <Button onClick={handleAddMemory} className="w-full">
              Save Memory
            </Button>
          </div>
        </Card>
      )}

      {/* Memories Gallery */}
      <div className="space-y-3">
        {memories.length === 0 && !showForm ? (
          <Card className="p-8 text-center text-muted-foreground">
            <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No memories yet. Start capturing your trip moments!</p>
          </Card>
        ) : (
          memories.map((memory) => (
            <Card key={memory.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex gap-4">
                <div className="text-3xl">{getMemoryIcon(memory.type)}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-sm text-muted-foreground">{memory.date}</p>
                      {memory.location && (
                        <p className="text-sm font-medium text-muted-foreground">
                          📍 {memory.location}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {memory.type}
                    </span>
                  </div>
                  <p className="text-sm mb-3">{memory.content}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleLike(memory.id)}
                      className="flex items-center gap-1 text-sm text-muted-foreground hover:text-red-600 transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${memory.liked ? 'fill-red-600 text-red-600' : ''}`}
                      />
                      {memory.likes}
                    </button>
                    <button
                      onClick={() => handleShare(memory.id)}
                      className="flex items-center gap-1 text-sm text-muted-foreground hover:text-blue-600 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Postcard Generator */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-3">Create a Postcard</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Generate a beautiful postcard from your trip photos and memories to share with friends
          and family.
        </p>
        <Button className="w-full gap-2">
          <ImageIcon className="w-4 h-4" />
          Generate Postcard
        </Button>
      </Card>
    </div>
  );
}
