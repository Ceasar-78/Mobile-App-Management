import { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Building, Plus, BarChart3, List, LogOut, User } from 'lucide-react';
import { User as UserType } from '../types';
import { motion } from 'motion/react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  user: UserType | null;
  onLogout: () => void;
}

export function Navigation({ activeTab, onTabChange, user, onLogout }: NavigationProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getUserInitials = (user: UserType) => {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  };

  const getUserDisplayName = (user: UserType) => {
    return `${user.firstName} ${user.lastName}`;
  };

  const navItems = [
    { id: 'create', label: 'Create Transaction', icon: Plus },
    { id: 'list', label: 'Transaction List', icon: List },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 }
  ];

  return (
    <motion.nav 
      className="bg-gradient-primary text-primary-foreground shadow-xl relative overflow-hidden"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-500/10"></div>
      <motion.div 
        className="absolute -inset-x-40 -inset-y-10 bg-gradient-to-r from-transparent via-white/5 to-transparent"
        animate={{ x: [-1000, 1000] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto p-4">
        <div className="flex flex-col sm:flex-row items-center justify-between">
          {/* Logo Section */}
          <motion.div 
            className="flex items-center mb-4 sm:mb-0"
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              animate={{ 
                rotate: isHovered ? 360 : 0,
                scale: isHovered ? 1.1 : 1
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <Building className="mr-3 h-8 w-8" />
            </motion.div>
            <div>
              <motion.h1 
                className="text-2xl font-bold"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Wina Bwangu
              </motion.h1>
              <motion.span 
                className="text-sm opacity-90 block"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                FINTECH Mobile Booth Manager
              </motion.span>
            </div>
          </motion.div>
          
          {/* Navigation Buttons */}
          <motion.div 
            className="flex flex-wrap gap-2 items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, staggerChildren: 0.1 }}
          >
            {navItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={activeTab === item.id ? 'secondary' : 'ghost'}
                  onClick={() => onTabChange(item.id)}
                  className={`text-primary-foreground hover:text-primary transition-all duration-300 ${
                    activeTab === item.id 
                      ? 'bg-white/20 backdrop-blur-sm animate-pulse-glow' 
                      : 'hover:bg-white/10'
                  }`}
                >
                  <motion.div
                    animate={activeTab === item.id ? { rotate: [0, 5, -5, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                  </motion.div>
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              </motion.div>
            ))}

            {user && (
              <motion.div 
                className="flex items-center gap-3 ml-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                {/* User Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button variant="ghost" className="flex items-center gap-2 hover:bg-white/10">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Avatar className="h-9 w-9 ring-2 ring-white/20">
                            <AvatarFallback className="bg-white/20 text-white font-bold backdrop-blur-sm">
                              {getUserInitials(user)}
                            </AvatarFallback>
                          </Avatar>
                        </motion.div>
                        <span className="text-sm hidden sm:inline font-medium">
                          {getUserDisplayName(user)}
                        </span>
                      </Button>
                    </motion.div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-white/95 backdrop-blur-md border-blue-200">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">{getUserDisplayName(user)}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                        <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="hover:bg-blue-50">
                      <User className="mr-2 h-4 w-4" />
                      Profile Settings
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                
                {/* Logout Button */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={onLogout}
                    className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary backdrop-blur-sm transition-all duration-300 hover-glow"
                  >
                    <motion.div
                      whileHover={{ rotate: 15 }}
                      transition={{ duration: 0.2 }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                    </motion.div>
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}