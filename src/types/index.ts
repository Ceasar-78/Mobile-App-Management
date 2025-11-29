export interface MobileBooth {
  id: string;
  name: string;
  location: string;
  services: string[];
}

export interface Service {
  name: string;
  monthLimit: number;
  revenuePerKwacha: number;
}

export interface Transaction {
  id: string;
  mobileBoothId: string;
  mobileBoothName: string;
  location: string;
  service: string;
  revenuePerKwacha: number;
  transactionAmount: number;
  date: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalCapitalRequired: number;
  serviceStats: {
    [service: string]: {
      cumulativeAmount: number;
      remainingLimit: number;
      monthLimit: number;
    };
  };
  boothRevenue: {
    [boothId: string]: number;
  };
  serviceFrequency: {
    [boothId: string]: {
      [service: string]: number;
    };
  };
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'agent' | 'admin';
  boothId?: string;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}