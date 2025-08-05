import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus } from 'lucide-react';

const Chart = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  // Generate path with ups and downs matching the screenshot pattern
  const generatePath = () => {
    const points = [
      [60, 120], [80, 110], [100, 125], [120, 100], [140, 115], 
      [160, 95], [180, 105], [200, 85], [220, 95], [240, 80],
      [260, 90], [280, 70], [300, 80], [320, 100], [340, 95],
      [360, 110], [380, 105], [400, 120], [420, 115], [440, 130],
      [460, 125], [480, 140], [500, 135], [520, 150], [540, 145],
      [560, 160], [580, 155], [600, 170], [620, 165], [640, 175],
      [660, 170], [680, 155], [700, 150], [720, 140], [740, 145]
    ];
    
    return points.map((point, index) => 
      `${index === 0 ? 'M' : 'L'} ${point[0]} ${point[1]}`
    ).join(' ');
  };

  const dataPoints = [
    [60, 120], [80, 110], [100, 125], [120, 100], [140, 115], 
    [160, 95], [180, 105], [200, 85], [220, 95], [240, 80],
    [260, 90], [280, 70], [300, 80], [320, 100], [340, 95],
    [360, 110], [380, 105], [400, 120], [420, 115], [440, 130],
    [460, 125], [480, 140], [500, 135], [520, 150], [540, 145],
    [560, 160], [580, 155], [600, 170], [620, 165], [640, 175],
    [660, 170], [680, 155], [700, 150], [720, 140], [740, 145]
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 mb-6">
      {/* Collapsible Header */}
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
          <h3 className="font-medium text-gray-900">Chart</h3>
        </div>
      </button>

      {/* Chart Content */}
      {isExpanded && (
        <div className="p-6">
          {/* Spend Button */}
          <div className="flex items-center space-x-4 mb-6">
            <button className="flex items-center space-x-2 px-3 py-2 bg-orange-100 text-orange-700 rounded-md text-sm font-medium hover:bg-orange-200 transition-colors">
              <Plus className="w-4 h-4" />
              <div className="w-3 h-3 bg-orange-500 rounded-sm"></div>
              <span>Spend</span>
            </button>
          </div>

          {/* Chart Container */}
          <div className="relative">
            {/* Y-axis Labels */}
            <div className="absolute left-0 top-0 h-64 flex flex-col justify-between text-xs text-orange-500 font-medium py-2">
              <span>$112k</span>
              <span>$775</span>
              <span>$430</span>
            </div>

            {/* Chart SVG */}
            <div className="ml-12 h-64 w-full bg-gray-50 rounded-lg p-4">
              <svg className="w-full h-full" viewBox="0 0 800 200">
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#f97316" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                
                {/* Grid lines - subtle */}
                <defs>
                  <pattern id="grid" width="40" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 20" fill="none" stroke="#f5f5f5" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Area under the line */}
                <path
                  d={`${generatePath()} L 740 180 L 60 180 Z`}
                  fill="url(#gradient)"
                />
                
                {/* Main line */}
                <path
                  d={generatePath()}
                  stroke="#f97316"
                  strokeWidth="2.5"
                  fill="none"
                  className="drop-shadow-sm"
                />
                
                {/* Data points - only show on hover areas */}
                {dataPoints.map((point, index) => (
                  <g key={index}>
                    {/* Invisible hover area */}
                    <circle
                      cx={point[0]}
                      cy={point[1]}
                      r="8"
                      fill="transparent"
                      className="hover:fill-orange-100 cursor-pointer"
                    />
                    {/* Visible dot on hover */}
                    <circle
                      cx={point[0]}
                      cy={point[1]}
                      r="3"
                      fill="#f97316"
                      stroke="white"
                      strokeWidth="2"
                      className="opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chart;