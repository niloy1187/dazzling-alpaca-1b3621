import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Heart, Plane, Home, AlertCircle, Check, X } from 'lucide-react';

interface InsurancePlan {
  id: string;
  name: string;
  price: number;
  coverage: string[];
  maxCoverage: number;
  deductible: number;
  recommended: boolean;
}

interface CoverageItem {
  name: string;
  included: boolean;
  description: string;
}

/**
 * TravelInsurance Component
 * 
 * Travel insurance options with:
 * - Multiple insurance plans
 * - Coverage comparison
 * - Claims management
 * - Real-time quotes
 * - Partner insurance providers
 */
export default function TravelInsurance() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>('premium');
  const [tripCost, setTripCost] = useState(5000);
  const [showClaims, setShowClaims] = useState(false);

  const insurancePlans: InsurancePlan[] = [
    {
      id: 'basic',
      name: 'Basic Protection',
      price: 49,
      coverage: ['Trip Cancellation', 'Medical Emergency', 'Baggage Loss'],
      maxCoverage: 50000,
      deductible: 250,
      recommended: false,
    },
    {
      id: 'standard',
      name: 'Standard Coverage',
      price: 89,
      coverage: [
        'Trip Cancellation',
        'Medical Emergency',
        'Baggage Loss',
        'Flight Delay',
        'Emergency Evacuation',
      ],
      maxCoverage: 100000,
      deductible: 150,
      recommended: false,
    },
    {
      id: 'premium',
      name: 'Premium Protection',
      price: 149,
      coverage: [
        'Trip Cancellation',
        'Medical Emergency',
        'Baggage Loss',
        'Flight Delay',
        'Emergency Evacuation',
        'Travel Assistance',
        'Adventure Activities',
        'Rental Car Coverage',
      ],
      maxCoverage: 250000,
      deductible: 0,
      recommended: true,
    },
  ];

  const coverageDetails: CoverageItem[] = [
    {
      name: 'Trip Cancellation',
      included: true,
      description: 'Reimburse up to 100% of prepaid trip costs',
    },
    {
      name: 'Medical Emergency',
      included: true,
      description: 'Cover emergency medical expenses abroad',
    },
    {
      name: 'Baggage Loss',
      included: true,
      description: 'Compensation for lost or delayed baggage',
    },
    {
      name: 'Flight Delay',
      included: true,
      description: 'Compensation for delays over 12 hours',
    },
    {
      name: 'Emergency Evacuation',
      included: true,
      description: 'Medical evacuation and repatriation',
    },
    {
      name: 'Travel Assistance',
      included: true,
      description: '24/7 travel assistance hotline',
    },
    {
      name: 'Adventure Activities',
      included: true,
      description: 'Coverage for adventure sports and activities',
    },
    {
      name: 'Rental Car Coverage',
      included: true,
      description: 'Car rental damage and liability coverage',
    },
  ];

  const activeClaims = [
    {
      id: 'CLM001',
      type: 'Baggage Loss',
      amount: 500,
      status: 'approved',
      date: '2024-03-10',
    },
    {
      id: 'CLM002',
      type: 'Flight Delay',
      amount: 150,
      status: 'pending',
      date: '2024-03-15',
    },
  ];

  const selectedPlanData = insurancePlans.find((p) => p.id === selectedPlan);
  const insurancePrice = selectedPlanData?.price || 0;
  const totalTripCost = tripCost + insurancePrice;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
          <Shield className="w-6 h-6" />
          Travel Insurance
        </h2>
        <p className="text-muted-foreground">
          Protect your trip with comprehensive coverage from trusted providers
        </p>
      </div>

      {/* Trip Cost Calculator */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <h3 className="font-semibold mb-4">Trip Cost Calculator</h3>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-2">Total Trip Cost</label>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold">$</span>
              <input
                type="number"
                value={tripCost}
                onChange={(e) => setTripCost(Number(e.target.value))}
                className="flex-1 px-3 py-2 border rounded-md"
              />
            </div>
          </div>

          {selectedPlanData && (
            <div className="bg-white rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Trip Cost</span>
                <span className="font-semibold">${tripCost}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Insurance ({selectedPlanData.name})</span>
                <span className="font-semibold">${insurancePrice}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total Cost</span>
                <span className="text-blue-900">${totalTripCost}</span>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Insurance Plans */}
      <div>
        <h3 className="font-semibold mb-4">Select Your Coverage</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insurancePlans.map((plan) => (
            <Card
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`p-6 cursor-pointer transition-all border-2 ${
                selectedPlan === plan.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-muted hover:border-muted-foreground'
              }`}
            >
              {plan.recommended && (
                <div className="mb-3 inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  ⭐ Recommended
                </div>
              )}

              <h4 className="font-bold text-lg mb-2">{plan.name}</h4>

              <div className="mb-4">
                <span className="text-3xl font-bold">${plan.price}</span>
                <span className="text-muted-foreground text-sm"> per trip</span>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span>Max Coverage: ${plan.maxCoverage.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-500" />
                  <span>Deductible: ${plan.deductible}</span>
                </div>
              </div>

              <div className="space-y-1 mb-4">
                {plan.coverage.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>{item}</span>
                  </div>
                ))}
                {plan.coverage.length > 3 && (
                  <p className="text-xs text-muted-foreground ml-6">
                    +{plan.coverage.length - 3} more benefits
                  </p>
                )}
              </div>

              <Button
                className="w-full"
                variant={selectedPlan === plan.id ? 'default' : 'outline'}
              >
                {selectedPlan === plan.id ? 'Selected' : 'Select'}
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Full Coverage Comparison */}
      {selectedPlanData && (
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Full Coverage Details</h3>

          <div className="space-y-3">
            {coverageDetails.map((item, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg flex items-start gap-3 ${
                  item.included ? 'bg-green-50' : 'bg-gray-50'
                }`}
              >
                {item.included ? (
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Claims Management */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Claims Management
          </h3>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowClaims(!showClaims)}
          >
            {showClaims ? 'Hide' : 'Show'} Claims
          </Button>
        </div>

        {showClaims && (
          <div className="space-y-3">
            {activeClaims.map((claim) => (
              <div key={claim.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium">{claim.type}</p>
                    <p className="text-sm text-muted-foreground">Claim ID: {claim.id}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      claim.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{claim.date}</span>
                  <span className="font-semibold">${claim.amount}</span>
                </div>
              </div>
            ))}

            <Button className="w-full gap-2">
              <Plus className="w-4 h-4" />
              File New Claim
            </Button>
          </div>
        )}
      </Card>

      {/* Insurance Partners */}
      <Card className="p-6 bg-purple-50 border-purple-200">
        <h3 className="font-semibold mb-4">🤝 Insurance Partners</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { name: 'AXA', logo: '🏢' },
            { name: 'Allianz', logo: '🏢' },
            { name: 'Zurich', logo: '🏢' },
            { name: 'Generali', logo: '🏢' },
          ].map((partner, idx) => (
            <div
              key={idx}
              className="p-3 bg-white rounded-lg text-center border border-purple-200"
            >
              <p className="text-2xl mb-1">{partner.logo}</p>
              <p className="text-sm font-medium">{partner.name}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Important Info */}
      <Card className="p-4 bg-amber-50 border-amber-200">
        <h4 className="font-semibold mb-2">ℹ️ Important Information</h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>✓ Coverage begins 24 hours after purchase</li>
          <li>✓ Pre-existing conditions may not be covered</li>
          <li>✓ Claims must be filed within 90 days</li>
          <li>✓ 24/7 claims support available</li>
          <li>✓ Coverage is worldwide</li>
        </ul>
      </Card>

      {/* Purchase Button */}
      {selectedPlanData && (
        <Button className="w-full h-12 text-base gap-2">
          <Shield className="w-5 h-5" />
          Purchase {selectedPlanData.name} - ${insurancePrice}
        </Button>
      )}
    </div>
  );
}

// Add missing import
import { Plus } from 'lucide-react';
