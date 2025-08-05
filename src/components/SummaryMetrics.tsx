import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const SummaryMetrics = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  const metrics = [
    { 
      label: 'Conversions ROAS:', 
      value: '0.00%', 
      percentage: '0%', 
      percentageColor: 'text-gray-500' 
    },
    { 
      label: 'Conversions ROAS:', 
      value: '$6,109.89', 
      percentage: '+27.42%', 
      percentageColor: 'text-green-500' 
    },
    { 
      label: 'Conversions ROAS:', 
      value: '0.00%', 
      percentage: '0%', 
      percentageColor: 'text-gray-500' 
    },
    { 
      label: 'Conversions ROAS:', 
      value: '$2,101', 
      percentage: '0%', 
      percentageColor: 'text-orange-500' 
    },
    { 
      label: 'Conversions ROAS:', 
      value: '$2.91', 
      percentage: '0%', 
      percentageColor: 'text-gray-500' 
    },
    { 
      label: 'Conversions ROAS:', 
      value: '0', 
      percentage: '0%', 
      percentageColor: 'text-gray-500' 
    },
    { 
      label: 'Conversions ROAS:', 
      value: '$0.00', 
      percentage: '0%', 
      percentageColor: 'text-gray-500' 
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 mb-6">
      {/* Header with collapse/expand functionality */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center space-x-2">
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          )}
          <h3 className="font-medium text-gray-900">Total Summary</h3>
        </div>
      </button>
      
      {/* Metrics Grid - Only show when expanded */}
      {isExpanded && (
        <div className="grid grid-cols-7 gap-6 p-6">
          {metrics.map((metric, index) => (
            <div key={index} className="flex flex-col">
              <div className="text-xs text-gray-600 mb-2 font-medium">
                {metric.label}
              </div>
              <div className="text-xl font-bold text-gray-900 mb-1">
                {metric.value}
              </div>
              <div className={`text-xs font-medium ${metric.percentageColor}`}>
                {metric.percentage}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SummaryMetrics;