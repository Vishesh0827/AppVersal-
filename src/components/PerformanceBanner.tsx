import React from 'react';
import { Play, ArrowRight } from 'lucide-react';

const PerformanceBanner = () => {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white mb-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-2">
            Evaluate performance of your ads on all levels
          </h2>
          <p className="text-orange-100 mb-4">
            Ads Manager is your authoritative full-funnel view on both Apple Search Ads data
            and post-install metrics to take informed actions & accelerate ROAS.
          </p>
          
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-orange-100 hover:text-white transition-colors">
              <span className="text-sm">How to read the metrics</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="text-orange-100 hover:text-white text-sm">
              Skip
            </button>
          </div>
        </div>
        
        <div className="ml-8">
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 min-w-[200px]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Appstore</span>
              <button className="bg-white/20 rounded-full p-2 hover:bg-white/30 transition-colors">
                <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
            <div className="text-xs text-orange-100">
              apple ads
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceBanner;