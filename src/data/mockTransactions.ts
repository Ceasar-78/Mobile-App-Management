import { Transaction } from '../types';
import { MOBILE_BOOTHS, SERVICES } from './staticData';

// Generate mock transaction data to simulate the 308 transactions
export function generateMockTransactions(): Transaction[] {
  const transactions: Transaction[] = [];
  const serviceNames = Object.keys(SERVICES);
  
  for (let i = 1; i <= 170; i++) {
    // Pick a random booth
    const booth = MOBILE_BOOTHS[Math.floor(Math.random() * MOBILE_BOOTHS.length)];
    
    // Pick a random service from those available at the booth
    const availableServices = booth.services;
    const service = availableServices[Math.floor(Math.random() * availableServices.length)];
    
    // Generate random transaction amount (between 100 and 5000)
    const amount = Math.floor(Math.random() * 4900) + 100;
    
    // Generate random date within last 30 days
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    
    transactions.push({
      id: `WB${String(i).padStart(7, '0')}`,
      mobileBoothId: booth.id,
      mobileBoothName: booth.name,
      location: booth.location,
      service: service,
      revenuePerKwacha: SERVICES[service].revenuePerKwacha,
      transactionAmount: amount,
      date: date.toISOString().split('T')[0]
    });
  }
  
  return transactions;
}

// Cache the mock transactions to avoid regenerating on every import
let cachedTransactions: Transaction[] | null = null;

export function getMockTransactions(): Transaction[] {
  if (!cachedTransactions) {
    cachedTransactions = generateMockTransactions();
  }
  return cachedTransactions;
}

// Deprecated: Use getMockTransactions() instead for better performance
export const MOCK_TRANSACTIONS = getMockTransactions();