import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Check, X, Settings, Clock, MapPin, AlertCircle } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'booking' | 'reminder' | 'recommendation' | 'alert' | 'update';
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

interface NotificationSettings {
  bookingUpdates: boolean;
  reminders: boolean;
  recommendations: boolean;
  alerts: boolean;
  updates: boolean;
  quietHours: boolean;
  quietStart: string;
  quietEnd: string;
}

/**
 * PushNotifications Component
 * 
 * Push notification system with:
 * - Real-time notifications
 * - Notification preferences
 * - Quiet hours
 * - Notification history
 * - Smart notification grouping
 */
export default function PushNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [settings, setSettings] = useState<NotificationSettings>({
    bookingUpdates: true,
    reminders: true,
    recommendations: true,
    alerts: true,
    updates: true,
    quietHours: false,
    quietStart: '22:00',
    quietEnd: '08:00',
  });

  // Mock notifications
  useEffect(() => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        title: 'Booking Confirmed',
        message: 'Your reservation at The Ritz-Carlton has been confirmed for March 25',
        type: 'booking',
        timestamp: new Date(Date.now() - 5 * 60000),
        read: false,
        actionUrl: '/bookings/1',
      },
      {
        id: '2',
        title: 'Reminder: Dinner Tonight',
        message: 'Your dinner reservation at Gaggan is in 2 hours. Arrive early for VIP check-in.',
        type: 'reminder',
        timestamp: new Date(Date.now() - 30 * 60000),
        read: false,
        actionUrl: '/itinerary',
      },
      {
        id: '3',
        title: 'New Recommendation',
        message: 'We found a hidden gem restaurant matching your preferences: Nahm Thai Cuisine',
        type: 'recommendation',
        timestamp: new Date(Date.now() - 60 * 60000),
        read: false,
        actionUrl: '/recommendations',
      },
      {
        id: '4',
        title: 'Weather Alert',
        message: 'Heavy rain expected in Bangkok tomorrow. Adjust your outdoor plans accordingly.',
        type: 'alert',
        timestamp: new Date(Date.now() - 2 * 60 * 60000),
        read: true,
        actionUrl: '/weather',
      },
      {
        id: '5',
        title: 'App Update Available',
        message: 'New features and improvements are now available. Update to get the best experience.',
        type: 'update',
        timestamp: new Date(Date.now() - 24 * 60 * 60000),
        read: true,
        actionUrl: '/settings',
      },
    ];

    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter((n) => !n.read).length);
  }, []);

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  const handleSettingChange = (key: keyof NotificationSettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return '📅';
      case 'reminder':
        return '⏰';
      case 'recommendation':
        return '⭐';
      case 'alert':
        return '⚠️';
      case 'update':
        return '📦';
      default:
        return '📢';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'booking':
        return 'bg-blue-50 border-blue-200';
      case 'reminder':
        return 'bg-purple-50 border-purple-200';
      case 'recommendation':
        return 'bg-green-50 border-green-200';
      case 'alert':
        return 'bg-orange-50 border-orange-200';
      case 'update':
        return 'bg-cyan-50 border-cyan-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Notification Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Bell className="w-6 h-6" />
            Notifications
          </h2>
          {unreadCount > 0 && (
            <p className="text-sm text-muted-foreground">
              You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowSettings(!showSettings)}
          className="gap-2"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Button>
      </div>

      {/* Notification Status */}
      <Card className={`p-4 ${notificationsEnabled ? 'bg-green-50 border-green-200' : 'bg-gray-50'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className={`w-5 h-5 ${notificationsEnabled ? 'text-green-600' : 'text-gray-400'}`} />
            <div>
              <p className="font-medium">
                {notificationsEnabled ? 'Notifications Enabled' : 'Notifications Disabled'}
              </p>
              <p className="text-sm text-muted-foreground">
                {notificationsEnabled
                  ? 'You will receive all notifications'
                  : 'You will not receive any notifications'}
              </p>
            </div>
          </div>
          <Button
            size="sm"
            variant={notificationsEnabled ? 'default' : 'outline'}
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          >
            {notificationsEnabled ? 'Disable' : 'Enable'}
          </Button>
        </div>
      </Card>

      {/* Settings Panel */}
      {showSettings && (
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="font-semibold mb-4">Notification Preferences</h3>

          <div className="space-y-4">
            {[
              { key: 'bookingUpdates', label: 'Booking Updates', icon: '📅' },
              { key: 'reminders', label: 'Reminders', icon: '⏰' },
              { key: 'recommendations', label: 'Recommendations', icon: '⭐' },
              { key: 'alerts', label: 'Alerts', icon: '⚠️' },
              { key: 'updates', label: 'App Updates', icon: '📦' },
            ].map((item) => (
              <label key={item.key} className="flex items-center gap-3 p-2 hover:bg-white rounded">
                <input
                  type="checkbox"
                  checked={settings[item.key as keyof NotificationSettings] as boolean}
                  onChange={(e) =>
                    handleSettingChange(item.key as keyof NotificationSettings, e.target.checked)
                  }
                  className="w-4 h-4"
                />
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </label>
            ))}

            {/* Quiet Hours */}
            <div className="border-t pt-4 mt-4">
              <label className="flex items-center gap-3 p-2 hover:bg-white rounded mb-3">
                <input
                  type="checkbox"
                  checked={settings.quietHours}
                  onChange={(e) => handleSettingChange('quietHours', e.target.checked)}
                  className="w-4 h-4"
                />
                <Clock className="w-5 h-5" />
                <span className="font-medium">Quiet Hours</span>
              </label>

              {settings.quietHours && (
                <div className="ml-7 space-y-3">
                  <div>
                    <label className="text-sm font-medium block mb-1">Start Time</label>
                    <input
                      type="time"
                      value={settings.quietStart}
                      onChange={(e) => handleSettingChange('quietStart', e.target.value)}
                      className="w-full px-3 py-2 border rounded-md text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium block mb-1">End Time</label>
                    <input
                      type="time"
                      value={settings.quietEnd}
                      onChange={(e) => handleSettingChange('quietEnd', e.target.value)}
                      className="w-full px-3 py-2 border rounded-md text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Notification Actions */}
      {notifications.length > 0 && (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleMarkAllAsRead}
            className="flex-1"
          >
            Mark All as Read
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearAll}
            className="flex-1 text-red-600 hover:text-red-700"
          >
            Clear All
          </Button>
        </div>
      )}

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No notifications yet</p>
          </Card>
        ) : (
          notifications.map((notification) => (
            <Card
              key={notification.id}
              className={`p-4 border-l-4 ${getNotificationColor(notification.type)} ${
                !notification.read ? 'bg-opacity-100' : 'bg-opacity-50'
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl">{getNotificationIcon(notification.type)}</span>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className={`font-semibold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground mb-2">
                    {notification.message}
                  </p>

                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatTime(notification.timestamp)}
                  </p>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  {!notification.read && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="gap-1"
                    >
                      <Check className="w-4 h-4" />
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteNotification(notification.id)}
                    className="gap-1 text-red-600 hover:text-red-700"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Notification Tips */}
      <Card className="p-4 bg-amber-50 border-amber-200">
        <h4 className="font-semibold mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          Notification Tips
        </h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>✓ Enable booking updates to get real-time confirmation</li>
          <li>✓ Set quiet hours to avoid notifications during sleep</li>
          <li>✓ Customize preferences for each notification type</li>
          <li>✓ Check notifications regularly for important updates</li>
        </ul>
      </Card>
    </div>
  );
}
