import React from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

const Header = () => {
  const tabs = [
    'Accounts',
    'Apps', 
    'Campaigns',
    'Ad groups',
    'Ad group outlets',
    'Keywords',
    'Search terms',
    'Negative keywords',
    'Ads',
    'CPP'
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900">All ad accounts</h1>
          
          <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Jul 5 - Jul 31, 2025</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
        
        <div className="flex space-x-6 overflow-x-auto">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`whitespace-nowrap pb-2 px-1 text-sm font-medium border-b-2 ${
                index === 9 
                  ? 'text-orange-500 border-orange-500' 
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;