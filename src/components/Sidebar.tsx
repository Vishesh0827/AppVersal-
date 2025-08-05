import React from 'react';
import { 
  Home, 
  BarChart3, 
  Target, 
  Globe, 
  Search, 
  TrendingUp, 
  Settings,
  Plus,
  History
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange }) => {
  const menuItems = [
    { icon: Home, label: 'Dashboard', page: 'dashboard' },
    { icon: BarChart3, label: 'Analytics' },
    { icon: Target, label: 'Campaigns' },
    { icon: Globe, label: 'Audiences' },
    { icon: Search, label: 'Keywords' },
    { icon: TrendingUp, label: 'Reports' },
    { icon: History, label: 'Change History', page: 'change-history' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-16 bg-orange-500 min-h-screen flex flex-col items-center py-6">
      <div className="w-8 h-8 bg-white rounded-full mb-8 flex items-center justify-center">
        <Plus className="w-4 h-4 text-orange-500" />
      </div>
      
      <nav className="flex flex-col space-y-6">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => item.page && onPageChange(item.page)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              item.page === currentPage
                ? 'bg-white text-orange-500' 
                : 'text-white hover:bg-orange-400'
            }`}
          >
            <item.icon className="w-5 h-5" />
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;