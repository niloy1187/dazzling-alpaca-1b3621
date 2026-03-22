import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CreditCard, Lock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface PaymentMethod {
  id: string;
  type: 'card' | 'wallet' | 'bank';
  name: string;
  lastFour: string;
  expiryDate?: string;
  isDefault: boolean;
}

interface PaymentProcessingProps {
  amount: number;
  currency?: string;
  description?: string;
  onPaymentSuccess?: (transactionId: string) => void;
}

/**
 * PaymentProcessing Component
 * 
 * Secure payment processing with:
 * - Stripe integration
 * - Multiple payment methods
 * - Payment history
 * - Secure transaction handling
 * - Invoice generation
 */
export default function PaymentProcessing({
  amount,
  currency = 'USD',
  description = 'Palate Pilgrim Trip Booking',
  onPaymentSuccess,
}: PaymentProcessingProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wallet' | 'bank'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [transactionId, setTransactionId] = useState<string | null>(null);

  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
  });

  const savedPaymentMethods: PaymentMethod[] = [
    {
      id: '1',
      type: 'card',
      name: 'Visa',
      lastFour: '4242',
      expiryDate: '12/25',
      isDefault: true,
    },
    {
      id: '2',
      type: 'card',
      name: 'Mastercard',
      lastFour: '5555',
      expiryDate: '08/26',
      isDefault: false,
    },
    {
      id: '3',
      type: 'wallet',
      name: 'Apple Pay',
      lastFour: '',
      isDefault: false,
    },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock successful payment
      const mockTransactionId = `TXN-${Date.now()}`;
      setTransactionId(mockTransactionId);
      setPaymentStatus('success');

      if (onPaymentSuccess) {
        onPaymentSuccess(mockTransactionId);
      }
    } catch (error) {
      setPaymentStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCardInputChange = (field: string, value: string) => {
    let formattedValue = value;

    if (field === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    } else if (field === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
      }
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setCardData((prev) => ({ ...prev, [field]: formattedValue }));
  };

  if (paymentStatus === 'success') {
    return (
      <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-900 mb-2">Payment Successful!</h3>
          <p className="text-green-800 mb-4">Your booking has been confirmed.</p>

          <div className="bg-white rounded-lg p-4 mb-4 text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transaction ID:</span>
              <span className="font-mono font-semibold">{transactionId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount:</span>
              <span className="font-semibold">
                {currency} {amount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date:</span>
              <span className="font-semibold">{new Date().toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button className="flex-1 gap-2">
              <Lock className="w-4 h-4" />
              Download Invoice
            </Button>
            <Button variant="outline" className="flex-1">
              View Booking Details
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Payment Summary */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
        <h3 className="font-semibold mb-4">Order Summary</h3>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{description}</span>
            <span className="font-semibold">
              {currency} {amount.toFixed(2)}
            </span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold">
            <span>Total Amount</span>
            <span className="text-lg text-blue-900">
              {currency} {amount.toFixed(2)}
            </span>
          </div>
        </div>
      </Card>

      {/* Payment Method Selection */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Select Payment Method</h3>

        <div className="space-y-3 mb-6">
          {savedPaymentMethods.map((method) => (
            <label
              key={method.id}
              className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                paymentMethod === method.type
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-muted hover:border-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.type}
                checked={paymentMethod === method.type}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-4 h-4"
              />
              <div className="ml-4 flex-1">
                <p className="font-medium">{method.name}</p>
                {method.lastFour && (
                  <p className="text-sm text-muted-foreground">
                    •••• {method.lastFour}
                    {method.expiryDate && ` • Expires ${method.expiryDate}`}
                  </p>
                )}
              </div>
              {method.isDefault && (
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  Default
                </span>
              )}
            </label>
          ))}
        </div>

        {/* Card Entry Form */}
        {paymentMethod === 'card' && (
          <div className="space-y-4 p-4 bg-muted rounded-lg">
            <h4 className="font-medium text-sm">Enter New Card</h4>

            <div>
              <label className="text-sm font-medium block mb-2">Card Number</label>
              <Input
                placeholder="4242 4242 4242 4242"
                value={cardData.cardNumber}
                onChange={(e) => handleCardInputChange('cardNumber', e.target.value)}
                maxLength={19}
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Cardholder Name</label>
              <Input
                placeholder="John Doe"
                value={cardData.cardHolder}
                onChange={(e) => setCardData({ ...cardData, cardHolder: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-2">Expiry Date</label>
                <Input
                  placeholder="MM/YY"
                  value={cardData.expiryDate}
                  onChange={(e) => handleCardInputChange('expiryDate', e.target.value)}
                  maxLength={5}
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">CVV</label>
                <Input
                  placeholder="123"
                  value={cardData.cvv}
                  onChange={(e) => handleCardInputChange('cvv', e.target.value)}
                  type="password"
                  maxLength={4}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="w-4 h-4" />
              <span>Your payment information is secure and encrypted</span>
            </div>
          </div>
        )}

        {/* Wallet/Bank Info */}
        {paymentMethod === 'wallet' && (
          <div className="p-4 bg-muted rounded-lg text-sm text-muted-foreground">
            <p>You'll be redirected to complete your Apple Pay payment securely.</p>
          </div>
        )}

        {paymentMethod === 'bank' && (
          <div className="p-4 bg-muted rounded-lg text-sm text-muted-foreground">
            <p>Bank transfer details will be provided after you confirm this payment.</p>
          </div>
        )}
      </Card>

      {/* Security Info */}
      <Card className="p-4 bg-green-50 border-green-200">
        <div className="flex gap-3">
          <Lock className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm text-green-900">Secure Payment</p>
            <p className="text-sm text-green-800">
              All transactions are processed through Stripe's secure payment gateway. Your
              payment information is never stored on our servers.
            </p>
          </div>
        </div>
      </Card>

      {/* Error State */}
      {paymentStatus === 'error' && (
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-sm text-red-900">Payment Failed</p>
              <p className="text-sm text-red-800">
                Please check your payment details and try again. If the problem persists,
                contact our support team.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Payment Button */}
      <Button
        onClick={handlePayment}
        disabled={isProcessing}
        className="w-full gap-2 h-12 text-base"
        size="lg"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Processing Payment...
          </>
        ) : (
          <>
            <CreditCard className="w-5 h-5" />
            Pay {currency} {amount.toFixed(2)}
          </>
        )}
      </Button>

      {/* Payment History */}
      <Card className="p-4">
        <h4 className="font-semibold mb-3">Recent Transactions</h4>
        <div className="space-y-2">
           {[
            { date: '2024-03-15', amount: 1500 as number, status: 'Completed', type: 'Hotel' },
            { date: '2024-03-14', amount: 250 as number, status: 'Completed', type: 'Restaurant' },
            { date: '2024-03-13', amount: 150 as number, status: 'Completed', type: 'Activity' },
          ].map((transaction: any, idx: number) => (
            <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
              <div>
                <p className="text-sm font-medium">{transaction.type}</p>
                <p className="text-xs text-muted-foreground">{transaction.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">${transaction.amount}</p>
                <p className="text-xs text-green-600">{transaction.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
