import { useState, useEffect, useCallback } from 'react';
import { Navigation } from './components/Navigation';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Dashboard } from './components/Dashboard';
import { LandingPage } from './components/LandingPage';
import { AuthForm } from './components/AuthForm';
import { Transaction, User, AuthState } from './types';
import { getMockTransactions } from './data/mockTransactions';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';

type AppView = 'landing' | 'auth' | 'app';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: false
  });
  const [isDarkMode, setIsDarkMode] = useState(false);

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockData = getMockTransactions();
      setTransactions(mockData);
    } catch (error) {
      console.error('Error loading transactions:', error);
      toast.error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Check for existing session on app load
    const checkAuthStatus = () => {
      const savedUser = localStorage.getItem('winaBwanguUser');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          setAuthState({
            isAuthenticated: true,
            user,
            loading: false
          });
          setCurrentView('app');
          loadTransactions();
        } catch (error) {
          console.error('Error parsing saved user:', error);
          localStorage.removeItem('winaBwanguUser');
        }
      }
    };

    checkAuthStatus();
  }, [loadTransactions]);

  const handleLogin = useCallback((user: User) => {
    setAuthState({
      isAuthenticated: true,
      user,
      loading: false
    });
    localStorage.setItem('winaBwanguUser', JSON.stringify(user));
    setCurrentView('app');
    loadTransactions();
  }, [loadTransactions]);

  const handleLogout = useCallback(() => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false
    });
    localStorage.removeItem('winaBwanguUser');
    setCurrentView('landing');
    setTransactions([]);
    toast.success('Logged out successfully');
  }, []);

  const handleTransactionCreate = useCallback((newTransaction: Transaction) => {
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  const handleTransactionDelete = useCallback((transactionId: string) => {
    setTransactions(prev => prev.filter(t => t.id !== transactionId));
  }, []);

  const generateNextTransactionId = useCallback(() => {
    const maxId = transactions.reduce((max, transaction) => {
      const idNumber = parseInt(transaction.id.replace('WB', ''));
      return Math.max(max, idNumber);
    }, 170); // Start from 170 since we have mock data up to WB0000170
    
    return `WB${String(maxId + 1).padStart(7, '0')}`;
  }, [transactions]);

  const pageVariants = {
    initial: { opacity: 0, x: -100 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: 100 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.6
  };

  // Landing Page View
  if (currentView === 'landing') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="landing"
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
        >
          <LandingPage onGetStarted={() => setCurrentView('auth')} />
          <Toaster />
        </motion.div>
      </AnimatePresence>
    );
  }

  // Authentication View
  if (currentView === 'auth') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="auth"
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
        >
          <AuthForm 
            onLogin={handleLogin}
            onBack={() => setCurrentView('landing')}
          />
          <Toaster />
        </motion.div>
      </AnimatePresence>
    );
  }

  // Main Application Loading
  if (loading) {
    return (
      <motion.div 
        className="min-h-screen bg-background flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="text-center space-y-4">
          <motion.div 
            className="relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-16 h-16 border-4 border-primary/30 rounded-full"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </motion.div>
          <motion.p 
            className="text-muted-foreground"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Loading Wina Bwangu system...
          </motion.p>
          <motion.div
            className="flex justify-center space-x-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="w-2 h-2 bg-primary rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: index * 0.2
                }}
              />
            ))}
          </motion.div>
        </div>
        <Toaster />
      </motion.div>
    );
  }

  // Main Application View
  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key="app"
        className="min-h-screen bg-background"
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        <Navigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          user={authState.user}
          onLogout={handleLogout}
        />
        
        <motion.main 
          className="container mx-auto px-4 py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <AnimatePresence mode="wait">
            {activeTab === 'create' && (
              <motion.div
                key="create"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <TransactionForm 
                  onTransactionCreate={handleTransactionCreate}
                  nextTransactionId={generateNextTransactionId()}
                />
              </motion.div>
            )}
            
            {activeTab === 'list' && (
              <motion.div
                key="list"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <TransactionList 
                  transactions={transactions}
                  onTransactionDelete={handleTransactionDelete}
                />
              </motion.div>
            )}
            
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <Dashboard transactions={transactions} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>
        
        <Toaster />
      </motion.div>
    </AnimatePresence>
  );
}