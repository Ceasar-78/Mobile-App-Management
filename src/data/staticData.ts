import { MobileBooth, Service } from '../types';

export const MOBILE_BOOTHS: MobileBooth[] = [
  {
    id: 'wina1',
    name: 'Wina1',
    location: 'Lusaka CPD',
    services: ['Airtel Money', 'MTN Money', 'Zamtel Money', 'Zanaco', 'FNB']
  },
  {
    id: 'wina2',
    name: 'Wina2', 
    location: 'Libala',
    services: ['Airtel Money', 'MTN Money', 'Zamtel Money', 'FNB']
  },
  {
    id: 'wina3',
    name: 'Wina3',
    location: 'Kabwata',
    services: ['Airtel Money', 'MTN Money', 'Zamtel Money', 'Zanaco', 'FNB']
  },
  {
    id: 'wina4',
    name: 'Wina4',
    location: 'Mandevu',
    services: ['Airtel Money', 'MTN Money', 'Zamtel Money']
  },
  {
    id: 'wina5',
    name: 'Wina5',
    location: 'Woodlands', 
    services: ['Airtel Money', 'MTN Money', 'Zanaco', 'FNB']
  },
  {
    id: 'wina6',
    name: 'Wina6',
    location: 'Matero East',
    services: ['Airtel Money', 'MTN Money', 'Zamtel Money']
  }
];

export const SERVICES: { [key: string]: Service } = {
  'Airtel Money': {
    name: 'Airtel Money',
    monthLimit: 350000,
    revenuePerKwacha: 0.05
  },
  'MTN Money': {
    name: 'MTN Money', 
    monthLimit: 160000,
    revenuePerKwacha: 0.06
  },
  'Zamtel Money': {
    name: 'Zamtel Money',
    monthLimit: 70000,
    revenuePerKwacha: 0.045
  },
  'Zanaco': {
    name: 'Zanaco',
    monthLimit: 80000,
    revenuePerKwacha: 0.035
  },
  'FNB': {
    name: 'FNB',
    monthLimit: 80000,
    revenuePerKwacha: 0.04
  }
};

export const TAX_RATE = 0.16; // 16% VAT