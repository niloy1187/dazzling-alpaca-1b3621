import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Loader2,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Phone,
} from 'lucide-react';

interface Booking {
  id: string;
  type: 'flight' | 'hotel' | 'activity' | 'restaurant';
  title: string;
  provider: string;
  confirmationNumber: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  price: number;
  notes?: string;
}

interface BookingManagementProps {
  tripId: number;
  bookings?: Booking[];
  onBookingAdded?: (booking: Booking) => void;
}

/**
 * BookingManagement Component
 * 
 * Comprehensive booking management system for:
 * - Flights, hotels, activities, and restaurants
 * - Confirmation tracking
 * - Status monitoring
 * - Quick access to booking details
 * - Customer support integration
 */
export default function BookingManagement({
  tripId,
  bookings = [],
  onBookingAdded,
}: BookingManagementProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    type: 'flight' as const,
    title: '',
    provider: '',
    confirmationNumber: '',
    date: '',
    time: '',
    price: 0,
    notes: '',
  });

  const handleAddBooking = () => {
    if (formData.title && formData.confirmationNumber) {
      const newBooking: Booking = {
        id: Date.now().toString(),
        ...formData,
        status: 'confirmed',
      };
      if (onBookingAdded) {
        onBookingAdded(newBooking);
      }
      setFormData({
        type: 'flight',
        title: '',
        provider: '',
        confirmationNumber: '',
        date: '',
        time: '',
        price: 0,
        notes: '',
      });
      setShowForm(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'cancelled':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getTypeEmoji = (type: string) => {
    switch (type) {
      case 'flight':
        return '✈️';
      case 'hotel':
        return '🏨';
      case 'activity':
        return '🎯';
      case 'restaurant':
        return '🍽️';
      default:
        return '📌';
    }
  };

  const totalSpent = bookings.reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      {bookings.length > 0 && (
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Bookings</p>
              <p className="text-2xl font-bold text-blue-900">{bookings.length}</p>
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Spent</p>
              <p className="text-2xl font-bold text-blue-900">${totalSpent.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Confirmed</p>
              <p className="text-2xl font-bold text-blue-900">
                {bookings.filter((b) => b.status === 'confirmed').length}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Add Booking Button */}
      <Button
        onClick={() => setShowForm(!showForm)}
        className="w-full gap-2"
        variant={showForm ? 'outline' : 'default'}
      >
        <Plus className="w-4 h-4" />
        {showForm ? 'Cancel' : 'Add Booking'}
      </Button>

      {/* Add Booking Form */}
      {showForm && (
        <Card className="p-6">
          <h3 className="font-semibold mb-4">New Booking</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-2">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value as any })
                  }
                  className="w-full px-3 py-2 border rounded-md text-sm"
                >
                  <option value="flight">Flight</option>
                  <option value="hotel">Hotel</option>
                  <option value="activity">Activity</option>
                  <option value="restaurant">Restaurant</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="E.g., Flight to Bangkok"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-2">Provider</label>
                <Input
                  value={formData.provider}
                  onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                  placeholder="E.g., Thai Airways"
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Confirmation #</label>
                <Input
                  value={formData.confirmationNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmationNumber: e.target.value })
                  }
                  placeholder="E.g., ABC123XYZ"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium block mb-2">Date</label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Time</label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Price</label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: parseFloat(e.target.value) })
                  }
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any special notes or requirements..."
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={2}
              />
            </div>

            <Button onClick={handleAddBooking} className="w-full">
              Save Booking
            </Button>
          </div>
        </Card>
      )}

      {/* Bookings List */}
      <div className="space-y-3">
        {bookings.length === 0 && !showForm ? (
          <Card className="p-8 text-center text-muted-foreground">
            <p>No bookings yet. Add your first booking to get started!</p>
          </Card>
        ) : (
          bookings.map((booking) => (
            <Card key={booking.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex gap-4 flex-1">
                  <div className="text-2xl">{getTypeEmoji(booking.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{booking.title}</h4>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        {getStatusIcon(booking.status)}
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {booking.provider} • {booking.date} at {booking.time}
                    </p>
                    <p className="text-sm mb-2">
                      <strong>Confirmation:</strong> {booking.confirmationNumber}
                    </p>
                    {booking.notes && (
                      <p className="text-sm text-muted-foreground italic">{booking.notes}</p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="font-semibold">${booking.price.toFixed(2)}</p>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" className="gap-1">
                      <Download className="w-3 h-3" />
                      Receipt
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1">
                      <Phone className="w-3 h-3" />
                      Support
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* 24/7 Support Banner */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-blue-600" />
          <div>
            <p className="font-semibold text-sm">Need Help?</p>
            <p className="text-xs text-muted-foreground">
              Our concierge team is available 24/7 to assist with your bookings
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
