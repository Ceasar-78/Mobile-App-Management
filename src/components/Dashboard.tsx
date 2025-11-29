import { useMemo, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { 
  TrendingUp, 
  DollarSign, 
  Building, 
  Users, 
  Activity,
  Zap,
  Target,
  Award,
  ArrowUp,
  ArrowDown,
  Eye,
  Smartphone
} from 'lucide-react';
import { Transaction, DashboardStats } from '../types';
import { SERVICES, TAX_RATE } from '../data/staticData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import exampleImage from 'figma:asset/65856395e781c889cb3ed63a5438af01d6685b03.png';

interface DashboardProps {
  transactions: Transaction[];
}

const COLORS = ['#1e40af', '#3b82f6', '#06b6d4', '#10b981', '#8b5cf6', '#f59e0b'];

export function Dashboard({ transactions }: DashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [visibleCards, setVisibleCards] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCards(prev => prev < 8 ? prev + 1 : prev);
    }, 200);
    return () => clearInterval(timer);
  }, []);

  const stats = useMemo<DashboardStats>(() => {
    const serviceStats: DashboardStats['serviceStats'] = {};
    const boothRevenue: DashboardStats['boothRevenue'] = {};
    const serviceFrequency: DashboardStats['serviceFrequency'] = {};
    
    let totalRevenue = 0;
    let totalCapitalRequired = 0;

    // Initialize service stats
    Object.keys(SERVICES).forEach(service => {
      serviceStats[service] = {
        cumulativeAmount: 0,
        remainingLimit: SERVICES[service].monthLimit,
        monthLimit: SERVICES[service].monthLimit
      };
    });

    // Process transactions
    transactions.forEach(transaction => {
      totalRevenue += transaction.transactionAmount * transaction.revenuePerKwacha;
      totalCapitalRequired += transaction.transactionAmount;

      // Update service stats
      if (serviceStats[transaction.service]) {
        serviceStats[transaction.service].cumulativeAmount += transaction.transactionAmount;
        serviceStats[transaction.service].remainingLimit = 
          Math.max(0, serviceStats[transaction.service].remainingLimit - transaction.transactionAmount);
      }

      // Update booth revenue
      if (!boothRevenue[transaction.mobileBoothId]) {
        boothRevenue[transaction.mobileBoothId] = 0;
      }
      boothRevenue[transaction.mobileBoothId] += transaction.transactionAmount * transaction.revenuePerKwacha;

      // Update service frequency
      if (!serviceFrequency[transaction.mobileBoothId]) {
        serviceFrequency[transaction.mobileBoothId] = {};
      }
      if (!serviceFrequency[transaction.mobileBoothId][transaction.service]) {
        serviceFrequency[transaction.mobileBoothId][transaction.service] = 0;
      }
      serviceFrequency[transaction.mobileBoothId][transaction.service]++;
    });

    return {
      totalRevenue,
      totalCapitalRequired,
      serviceStats,
      boothRevenue,
      serviceFrequency
    };
  }, [transactions]);

  const chartData = useMemo(() => {
    return Object.entries(stats.boothRevenue).map(([boothId, revenue]) => ({
      booth: boothId.toUpperCase(),
      revenue: revenue,
      transactions: transactions.filter(t => t.mobileBoothId === boothId).length
    }));
  }, [stats.boothRevenue, transactions]);

  const serviceData = useMemo(() => {
    return Object.entries(stats.serviceStats).map(([service, data]) => ({
      name: service,
      usage: ((data.monthLimit - data.remainingLimit) / data.monthLimit) * 100,
      amount: data.cumulativeAmount,
      remaining: data.remainingLimit
    }));
  }, [stats.serviceStats]);

  const timeSeriesData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toISOString().split('T')[0];
    });

    return last7Days.map(date => {
      const dayTransactions = transactions.filter(t => t.date === date);
      const revenue = dayTransactions.reduce((sum, t) => sum + (t.transactionAmount * t.revenuePerKwacha), 0);
      return {
        date: date.slice(-2),
        revenue,
        transactions: dayTransactions.length
      };
    });
  }, [transactions]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section with Live Clock */}
      <motion.div 
        variants={cardVariants}
        className="bg-gradient-primary text-white rounded-xl p-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-500/20"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <motion.h1 
              className="text-3xl font-bold mb-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Wina Bwangu Dashboard
            </motion.h1>
            <motion.p 
              className="text-blue-100"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Real-time mobile money transaction insights
            </motion.p>
          </div>
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="text-2xl font-mono font-bold">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-blue-200 text-sm">
              {currentTime.toLocaleDateString()}
            </div>
          </motion.div>
        </div>
        <motion.div 
          className="absolute -bottom-2 -right-2 w-24 h-24 opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Smartphone className="w-full h-full" />
        </motion.div>
      </motion.div>

      {/* Key Metrics Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        {[
          {
            title: "Total Revenue",
            value: `ZMW ${stats.totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`,
            icon: DollarSign,
            color: "text-green-600",
            bgColor: "bg-green-50",
            change: "+12.5%",
            trend: "up"
          },
          {
            title: "Capital Required",
            value: `ZMW ${stats.totalCapitalRequired.toLocaleString()}`,
            icon: Building,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            change: "+8.2%",
            trend: "up"
          },
          {
            title: "Tax Obligations",
            value: `ZMW ${(stats.totalCapitalRequired * TAX_RATE).toLocaleString(undefined, { maximumFractionDigits: 2 })}`,
            icon: Target,
            color: "text-orange-600",
            bgColor: "bg-orange-50",
            change: "16% VAT",
            trend: "neutral"
          },
          {
            title: "Active Transactions",
            value: transactions.length.toString(),
            icon: Activity,
            color: "text-purple-600",
            bgColor: "bg-purple-50",
            change: "+5.3%",
            trend: "up"
          }
        ].map((metric, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className={`${visibleCards > index ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
          >
            <Card className="hover-lift hover-glow bg-gradient-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{metric.title}</p>
                    <motion.p 
                      className="text-2xl font-bold"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      {metric.value}
                    </motion.p>
                    <div className="flex items-center mt-2">
                      {metric.trend === "up" && <ArrowUp className="w-4 h-4 text-green-600 mr-1" />}
                      {metric.trend === "down" && <ArrowDown className="w-4 h-4 text-red-600 mr-1" />}
                      <span className={`text-sm ${metric.trend === "up" ? "text-green-600" : metric.trend === "down" ? "text-red-600" : "text-gray-600"}`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                  <motion.div 
                    className={`${metric.bgColor} p-3 rounded-full`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue by Booth Chart */}
        <motion.div variants={cardVariants}>
          <Card className="hover-lift bg-gradient-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <TrendingUp className="w-5 h-5 text-primary" />
                </motion.div>
                Revenue by Booth
              </CardTitle>
              <Badge variant="secondary" className="animate-pulse-glow">
                Live Data
              </Badge>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1e40af" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#1e40af" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                  <XAxis dataKey="booth" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#f8fafc', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#1e40af" 
                    fill="url(#revenueGradient)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Service Usage Pie Chart */}
        <motion.div variants={cardVariants}>
          <Card className="hover-lift bg-gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Eye className="w-5 h-5 text-primary" />
                </motion.div>
                Service Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={serviceData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="amount"
                    label={(entry) => entry.name}
                  >
                    {serviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`ZMW ${value.toLocaleString()}`, 'Amount']}
                    contentStyle={{ 
                      backgroundColor: '#f8fafc', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Time Series and Image Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 7-Day Trend */}
        <motion.div variants={cardVariants} className="lg:col-span-2">
          <Card className="hover-lift bg-gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Zap className="w-5 h-5 text-primary" />
                </motion.div>
                7-Day Revenue Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timeSeriesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#f8fafc', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#1e40af" 
                    strokeWidth={3}
                    dot={{ fill: '#1e40af', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#1e40af', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Inspirational Image Card */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Card className="hover-lift bg-gradient-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                FINTECH Excellence
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div 
                className="relative rounded-lg overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <img 
                  src={exampleImage}
                  alt="FINTECH Innovation" 
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </motion.div>
              <div className="text-sm text-muted-foreground">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  Revolutionizing mobile money management across Lusaka District with cutting-edge technology and seamless user experience.
                </motion.p>
              </div>
              <motion.div 
                className="flex items-center justify-center p-3 bg-gradient-primary rounded-lg text-white text-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                🚀 Innovation • 💼 Professional • 🔒 Secure
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Service Limits Progress */}
      <motion.div variants={cardVariants}>
        <Card className="hover-lift bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Users className="w-5 h-5 text-primary" />
              </motion.div>
              Service Limits & Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(stats.serviceStats).map(([service, data], index) => {
                const usagePercentage = ((data.monthLimit - data.remainingLimit) / data.monthLimit) * 100;
                return (
                  <motion.div 
                    key={service}
                    className="space-y-3 p-4 rounded-lg bg-gradient-secondary border border-blue-100"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm">{service}</h4>
                      <Badge 
                        variant={usagePercentage > 80 ? "destructive" : usagePercentage > 60 ? "secondary" : "default"}
                        className="text-xs"
                      >
                        {usagePercentage.toFixed(1)}%
                      </Badge>
                    </div>
                    <Progress 
                      value={usagePercentage} 
                      className="h-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Used: ZMW {(data.monthLimit - data.remainingLimit).toLocaleString()}</span>
                      <span>Remaining: ZMW {data.remainingLimit.toLocaleString()}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}