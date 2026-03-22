import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BarChart3,
  TrendingUp,
  Users,
  MapPin,
  Clock,
  DollarSign,
  Download,
  Filter,
} from 'lucide-react';

interface AnalyticsData {
  totalSpent: number;
  activitiesCompleted: number;
  destinationsVisited: number;
  averageDailySpend: number;
  recommendationsUsed: number;
  recommendationAccuracy: number;
}

interface ChartData {
  label: string;
  value: number;
  percentage: number;
}

/**
 * AdvancedAnalyticsDashboard Component
 * 
 * Comprehensive analytics with:
 * - Spending breakdown and trends
 * - Activity completion rates
 * - Recommendation effectiveness
 * - User behavior insights
 * - Export functionality
 */
export default function AdvancedAnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'trip'>('trip');
  const [selectedMetric, setSelectedMetric] = useState<'spending' | 'activities' | 'recommendations'>('spending');

  const analyticsData: AnalyticsData = {
    totalSpent: 3750,
    activitiesCompleted: 24,
    destinationsVisited: 8,
    averageDailySpend: 312.5,
    recommendationsUsed: 18,
    recommendationAccuracy: 92,
  };

  const spendingByCategory: ChartData[] = [
    { label: 'Accommodation', value: 1500, percentage: 40 },
    { label: 'Food & Dining', value: 1125, percentage: 30 },
    { label: 'Activities', value: 750, percentage: 20 },
    { label: 'Shopping', value: 225, percentage: 6 },
    { label: 'Transportation', value: 150, percentage: 4 },
  ];

  const activityBreakdown: ChartData[] = [
    { label: 'Cultural Sites', value: 8, percentage: 33 },
    { label: 'Dining Experiences', value: 7, percentage: 29 },
    { label: 'Adventure Activities', value: 5, percentage: 21 },
    { label: 'Shopping', value: 4, percentage: 17 },
  ];

  const recommendationMetrics: ChartData[] = [
    { label: 'Restaurants Recommended', value: 12, percentage: 67 },
    { label: 'Activities Recommended', value: 4, percentage: 22 },
    { label: 'Hotels Recommended', value: 2, percentage: 11 },
  ];

  const dailySpendingTrend = [
    { day: 'Day 1', amount: 450 },
    { day: 'Day 2', amount: 280 },
    { day: 'Day 3', amount: 520 },
    { day: 'Day 4', amount: 310 },
    { day: 'Day 5', amount: 380 },
    { day: 'Day 6', amount: 420 },
    { day: 'Day 7', amount: 390 },
    { day: 'Day 8', amount: 420 },
    { day: 'Day 9', amount: 500 },
    { day: 'Day 10', amount: 280 },
    { day: 'Day 11', amount: 350 },
    { day: 'Day 12', amount: 320 },
  ];

  const maxSpend = Math.max(...dailySpendingTrend.map((d) => d.amount));

  const getCurrentData = () => {
    switch (selectedMetric) {
      case 'activities':
        return activityBreakdown;
      case 'recommendations':
        return recommendationMetrics;
      default:
        return spendingByCategory;
    }
  };

  const currentData = getCurrentData();

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">📊 Trip Analytics</h2>
          <p className="text-sm text-muted-foreground">Comprehensive insights from your journey</p>
        </div>
        <div className="flex gap-2">
          {(['week', 'month', 'trip'] as const).map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Spent</p>
              <p className="text-2xl font-bold text-blue-900">${analyticsData.totalSpent}</p>
              <p className="text-xs text-blue-700 mt-1">
                ${analyticsData.averageDailySpend}/day average
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-600 opacity-50" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Activities Completed</p>
              <p className="text-2xl font-bold text-green-900">{analyticsData.activitiesCompleted}</p>
              <p className="text-xs text-green-700 mt-1">
                {analyticsData.destinationsVisited} destinations
              </p>
            </div>
            <MapPin className="w-8 h-8 text-green-600 opacity-50" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Recommendations Used</p>
              <p className="text-2xl font-bold text-purple-900">{analyticsData.recommendationsUsed}</p>
              <p className="text-xs text-purple-700 mt-1">
                {analyticsData.recommendationAccuracy}% accuracy
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-600 opacity-50" />
          </div>
        </Card>
      </div>

      {/* Metric Selection */}
      <div className="flex gap-2">
        {[
          { id: 'spending', label: '💰 Spending', icon: DollarSign },
          { id: 'activities', label: '🎯 Activities', icon: MapPin },
          { id: 'recommendations', label: '⭐ Recommendations', icon: TrendingUp },
        ].map((metric) => (
          <Button
            key={metric.id}
            variant={selectedMetric === metric.id ? 'default' : 'outline'}
            className="gap-2"
            onClick={() => setSelectedMetric(metric.id as any)}
          >
            {metric.label}
          </Button>
        ))}
      </div>

      {/* Main Chart */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          {selectedMetric === 'spending' && 'Spending Breakdown'}
          {selectedMetric === 'activities' && 'Activity Distribution'}
          {selectedMetric === 'recommendations' && 'Recommendation Types'}
        </h3>

        <div className="space-y-4">
          {currentData.map((item, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-sm font-semibold">
                  {selectedMetric === 'spending' ? `$${item.value}` : item.value}
                  <span className="text-muted-foreground ml-2">({item.percentage}%)</span>
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    idx % 3 === 0
                      ? 'bg-blue-500'
                      : idx % 3 === 1
                        ? 'bg-green-500'
                        : 'bg-purple-500'
                  }`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Daily Spending Trend */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Daily Spending Trend
        </h3>

        <div className="flex items-end justify-between h-48 gap-1 p-4 bg-muted rounded-lg">
          {dailySpendingTrend.map((day, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t transition-all hover:from-blue-600 hover:to-blue-500 cursor-pointer"
                style={{ height: `${(day.amount / maxSpend) * 100}%` }}
                title={`${day.day}: $${day.amount}`}
              />
              <span className="text-xs text-muted-foreground">{day.day.split(' ')[1]}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-blue-50 rounded text-sm">
          <p className="text-muted-foreground">
            💡 <strong>Insight:</strong> Your highest spending day was Day 3 ($520). Consider
            planning high-budget activities strategically.
          </p>
        </div>
      </Card>

      {/* Insights & Recommendations */}
      <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Personalized Insights
        </h3>

        <div className="space-y-3">
          <div className="flex gap-3">
            <span className="text-xl">📈</span>
            <div>
              <p className="font-medium text-sm">Spending Optimization</p>
              <p className="text-sm text-muted-foreground">
                You're 12% below your budget. Consider splurging on that premium dining
                experience you've been eyeing!
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-xl">⭐</span>
            <div>
              <p className="font-medium text-sm">High-Value Recommendations</p>
              <p className="text-sm text-muted-foreground">
                Your recommendations have a 92% satisfaction rate. Keep using the concierge
                for personalized suggestions!
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-xl">🎯</span>
            <div>
              <p className="font-medium text-sm">Activity Pace</p>
              <p className="text-sm text-muted-foreground">
                You're averaging 2 activities per day. Great balance between exploration and
                relaxation!
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Export Options */}
      <div className="flex gap-2">
        <Button className="flex-1 gap-2">
          <Download className="w-4 h-4" />
          Export Report (PDF)
        </Button>
        <Button variant="outline" className="flex-1 gap-2">
          <Download className="w-4 h-4" />
          Export Data (CSV)
        </Button>
      </div>
    </div>
  );
}
