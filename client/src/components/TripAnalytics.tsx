import React from 'react';
import { Card } from '@/components/ui/card';
import { BarChart, PieChart, TrendingUp, DollarSign, MapPin, Clock } from 'lucide-react';

interface TripAnalyticsProps {
  tripName: string;
  totalSpent?: number;
  activitiesCompleted?: number;
  locationsVisited?: number;
  daysRemaining?: number;
}

/**
 * TripAnalytics Component
 * 
 * Displays trip statistics and analytics including:
 * - Spending breakdown
 * - Activities completed
 * - Locations visited
 * - Trip timeline
 */
export default function TripAnalytics({
  tripName,
  totalSpent = 0,
  activitiesCompleted = 0,
  locationsVisited = 0,
  daysRemaining = 0,
}: TripAnalyticsProps) {
  const stats = [
    {
      label: 'Total Spent',
      value: `$${totalSpent}`,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Activities',
      value: activitiesCompleted,
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Locations',
      value: locationsVisited,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Days Left',
      value: daysRemaining,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Spending Breakdown */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <BarChart className="w-5 h-5" />
          Spending Breakdown
        </h3>
        <div className="space-y-3">
          {[
            { category: 'Accommodation', amount: totalSpent * 0.4, color: 'bg-blue-500' },
            { category: 'Food & Dining', amount: totalSpent * 0.3, color: 'bg-green-500' },
            { category: 'Activities', amount: totalSpent * 0.2, color: 'bg-purple-500' },
            { category: 'Transportation', amount: totalSpent * 0.1, color: 'bg-orange-500' },
          ].map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">{item.category}</span>
                <span className="text-sm text-muted-foreground">${item.amount.toFixed(2)}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <div
                  className={`${item.color} h-full`}
                  style={{ width: `${(item.amount / totalSpent) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Activity Insights */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <PieChart className="w-5 h-5" />
          Activity Insights
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
            <span className="text-sm">Cultural Sites Visited</span>
            <span className="font-semibold">5</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
            <span className="text-sm">Restaurants Tried</span>
            <span className="font-semibold">8</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
            <span className="text-sm">Photos Taken</span>
            <span className="font-semibold">247</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
            <span className="text-sm">New Friends Met</span>
            <span className="font-semibold">12</span>
          </div>
        </div>
      </Card>

      {/* Recommendations */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-3">Trip Recommendations</h3>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <span className="text-blue-600">✓</span>
            <span>You're on track with your budget! Keep up the great spending habits.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">✓</span>
            <span>Consider visiting one more cultural site before leaving.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-600">✓</span>
            <span>Try a local specialty restaurant you haven't visited yet.</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
