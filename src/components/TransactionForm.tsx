import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MOBILE_BOOTHS, SERVICES } from '../data/staticData';
import { Transaction } from '../types';
import { toast } from 'sonner@2.0.3';

interface TransactionFormProps {
  onTransactionCreate: (transaction: Transaction) => void;
  nextTransactionId: string;
}

export function TransactionForm({ onTransactionCreate, nextTransactionId }: TransactionFormProps) {
  const [selectedBoothId, setSelectedBoothId] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [transactionAmount, setTransactionAmount] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedBooth = MOBILE_BOOTHS.find(booth => booth.id === selectedBoothId);
  const availableServices = selectedBooth?.services || [];
  const selectedServiceData = selectedService ? SERVICES[selectedService] : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedBoothId || !selectedService || !transactionAmount) {
      toast.error('Please fill all required fields');
      return;
    }

    const amount = parseFloat(transactionAmount);
    if (amount <= 0) {
      toast.error('Transaction amount must be greater than 0');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const newTransaction: Transaction = {
        id: nextTransactionId,
        mobileBoothId: selectedBoothId,
        mobileBoothName: selectedBooth!.name,
        location: selectedBooth!.location,
        service: selectedService,
        revenuePerKwacha: SERVICES[selectedService].revenuePerKwacha,
        transactionAmount: amount,
        date: new Date().toISOString().split('T')[0]
      };

      onTransactionCreate(newTransaction);
      
      // Reset form
      setSelectedBoothId('');
      setSelectedService('');
      setTransactionAmount('');
      
      toast.success('Transaction created successfully!');
    } catch (error) {
      toast.error('Failed to create transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset service selection when booth changes
  useEffect(() => {
    setSelectedService('');
  }, [selectedBoothId]);

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Create New Transaction</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Transaction ID */}
          <div className="space-y-2">
            <Label>Transaction ID</Label>
            <Input 
              value={nextTransactionId} 
              disabled 
              className="bg-muted"
            />
          </div>

          {/* Mobile Booth Selection */}
          <div className="space-y-2">
            <Label htmlFor="booth">Mobile Booth *</Label>
            <Select value={selectedBoothId} onValueChange={setSelectedBoothId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a mobile booth" />
              </SelectTrigger>
              <SelectContent>
                {MOBILE_BOOTHS.map(booth => (
                  <SelectItem key={booth.id} value={booth.id}>
                    {booth.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Location Display */}
          {selectedBooth && (
            <div className="space-y-2">
              <Label>Location</Label>
              <Input 
                value={selectedBooth.location} 
                disabled 
                className="bg-muted"
              />
            </div>
          )}

          {/* Service Selection */}
          <div className="space-y-2">
            <Label htmlFor="service">Service *</Label>
            <Select 
              value={selectedService} 
              onValueChange={setSelectedService}
              disabled={!selectedBoothId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {availableServices.map(service => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Revenue per Kwacha Display */}
          {selectedServiceData && (
            <div className="space-y-2">
              <Label>Revenue per Kwacha</Label>
              <Input 
                value={selectedServiceData.revenuePerKwacha.toFixed(3)} 
                disabled 
                className="bg-muted"
              />
            </div>
          )}

          {/* Transaction Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Transaction Amount (ZMW) *</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              value={transactionAmount}
              onChange={(e) => setTransactionAmount(e.target.value)}
              placeholder="Enter transaction amount"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Transaction...' : 'Create Transaction'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}