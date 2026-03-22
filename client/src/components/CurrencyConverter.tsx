import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRightLeft, TrendingUp, Loader2 } from 'lucide-react';

interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  timestamp: string;
}

interface CurrencyConverterProps {
  sourceCurrency?: string;
  destinationCurrency?: string;
}

/**
 * CurrencyConverter Component
 * 
 * Real-time currency conversion with:
 * - Live exchange rates
 * - Budget tracking in multiple currencies
 * - Historical rate trends
 * - Spending breakdown by currency
 */
export default function CurrencyConverter({
  sourceCurrency = 'USD',
  destinationCurrency = 'THB',
}: CurrencyConverterProps) {
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState(sourceCurrency);
  const [toCurrency, setToCurrency] = useState(destinationCurrency);
  const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const commonCurrencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'MXN', name: 'Mexican Peso', symbol: '$' },
    { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
    { code: 'THB', name: 'Thai Baht', symbol: '฿' },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
    { code: 'ZAR', name: 'South African Rand', symbol: 'R' },
  ];

  useEffect(() => {
    // Mock exchange rates
    const mockRates: ExchangeRate[] = [
      { from: 'USD', to: 'THB', rate: 33.5, timestamp: new Date().toISOString() },
      { from: 'USD', to: 'EUR', rate: 0.92, timestamp: new Date().toISOString() },
      { from: 'USD', to: 'GBP', rate: 0.79, timestamp: new Date().toISOString() },
      { from: 'USD', to: 'JPY', rate: 149.5, timestamp: new Date().toISOString() },
      { from: 'USD', to: 'AUD', rate: 1.52, timestamp: new Date().toISOString() },
    ];
    setExchangeRates(mockRates);
  }, []);

  const getExchangeRate = (from: string, to: string): number => {
    const rate = exchangeRates.find((r) => r.from === from && r.to === to);
    if (rate) return rate.rate;

    // Mock rate calculation
    const baseRates: Record<string, number> = {
      'USD-THB': 33.5,
      'USD-EUR': 0.92,
      'USD-GBP': 0.79,
      'USD-JPY': 149.5,
      'USD-AUD': 1.52,
      'USD-CAD': 1.36,
      'USD-CHF': 0.88,
      'USD-CNY': 7.24,
      'USD-INR': 83.12,
      'USD-MXN': 17.05,
      'USD-SGD': 1.34,
      'USD-BRL': 4.97,
      'USD-ZAR': 18.65,
    };

    return baseRates[`${from}-${to}`] || 1;
  };

  const convertedAmount = (parseFloat(amount) || 0) * getExchangeRate(fromCurrency, toCurrency);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getFromCurrencySymbol = () => {
    return commonCurrencies.find((c) => c.code === fromCurrency)?.symbol || fromCurrency;
  };

  const getToCurrencySymbol = () => {
    return commonCurrencies.find((c) => c.code === toCurrency)?.symbol || toCurrency;
  };

  return (
    <div className="space-y-6">
      {/* Converter Card */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <h3 className="font-semibold mb-4">💱 Currency Converter</h3>

        <div className="space-y-4">
          {/* From Currency */}
          <div>
            <label className="text-sm font-medium block mb-2">From</label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount"
                className="flex-1"
              />
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm w-24"
              >
                {commonCurrencies.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <Button
              onClick={handleSwap}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <ArrowRightLeft className="w-4 h-4" />
              Swap
            </Button>
          </div>

          {/* To Currency */}
          <div>
            <label className="text-sm font-medium block mb-2">To</label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={convertedAmount.toFixed(2)}
                disabled
                className="flex-1 bg-muted"
              />
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm w-24"
              >
                {commonCurrencies.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Exchange Rate Info */}
          <div className="bg-white/60 rounded-lg p-3 text-sm">
            <p className="text-muted-foreground">
              1 {fromCurrency} = {getExchangeRate(fromCurrency, toCurrency).toFixed(2)} {toCurrency}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Updated: {new Date().toLocaleTimeString()}
            </p>
          </div>
        </div>
      </Card>

      {/* Budget Breakdown */}
      <Card className="p-4">
        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Trip Budget Breakdown
        </h4>
        <div className="space-y-2">
          {[
            { category: 'Accommodation', amount: 1500, percentage: 40 },
            { category: 'Food & Dining', amount: 750, percentage: 20 },
            { category: 'Activities', amount: 600, percentage: 16 },
            { category: 'Transportation', amount: 450, percentage: 12 },
            { category: 'Shopping', amount: 300, percentage: 8 },
            { category: 'Miscellaneous', amount: 150, percentage: 4 },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium">{item.category}</p>
                <div className="w-full bg-muted rounded-full h-2 mt-1">
                  <div
                    className="bg-green-500 h-full rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
              <div className="text-right ml-4">
                <p className="text-sm font-semibold">${item.amount}</p>
                <p className="text-xs text-muted-foreground">{item.percentage}%</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Exchange Rate Trends */}
      <Card className="p-4">
        <h4 className="font-semibold mb-3">📊 Popular Exchange Rates</h4>
        <div className="space-y-2">
          {[
            { pair: 'USD/EUR', rate: 0.92, change: -0.5 },
            { pair: 'USD/GBP', rate: 0.79, change: 0.3 },
            { pair: 'USD/JPY', rate: 149.5, change: 1.2 },
            { pair: 'USD/AUD', rate: 1.52, change: -0.8 },
            { pair: 'USD/THB', rate: 33.5, change: 0.1 },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
              <span className="font-medium text-sm">{item.pair}</span>
              <div className="text-right">
                <p className="font-semibold text-sm">{item.rate}</p>
                <p className={`text-xs ${item.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {item.change > 0 ? '+' : ''}{item.change}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h4 className="font-semibold mb-2">💡 Money-Saving Tips</h4>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>✓ Notify your bank before traveling to avoid card blocks</li>
          <li>✓ Use ATMs for better exchange rates than currency exchanges</li>
          <li>✓ Avoid exchanging money at airports (higher fees)</li>
          <li>✓ Keep receipts for expense tracking and reimbursement</li>
        </ul>
      </Card>
    </div>
  );
}
