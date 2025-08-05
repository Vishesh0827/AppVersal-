import React, { useState } from 'react';
import { Search, ChevronDown, User, Info } from 'lucide-react';

const ChangeHistory = () => {
  const [activeFilter, setActiveFilter] = useState('All changes');
  const [searchTerm, setSearchTerm] = useState('');
  const [linesPerPage, setLinesPerPage] = useState('10');

  const filters = [
    { name: 'All changes', count: 1 },
    { name: 'Bidding', count: 1 },
    { name: 'Budget', count: 1 },
    { name: 'Audience and targeting', count: 1 },
    { name: 'Optimization', count: 1 },
    { name: 'Status', count: 1 },
    { name: 'Keywords', count: 1 },
    { name: 'Scheduling', count: 1 },
  ];

  const changeData = {
    user: 'User change',
    action: 'Bulk action',
    date: 'Jul 11, 2025 12:41 PM',
    email: 'harshad.hiralagi@mobavenue.com',
    change: '1 exact match keyword CPT bid changed',
    campaign: 'Branding (LOC)',
    brand: 'Brand'
  };

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Change history</h1>
        <p className="text-gray-600">
          All changes of your Ad Account organised chronologically to track the cause of ad performance change and troubleshoot with ease.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex space-x-8 overflow-x-auto">
          {filters.map((filter) => (
            <button
              key={filter.name}
              onClick={() => setActiveFilter(filter.name)}
              className={`whitespace-nowrap pb-4 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeFilter === filter.name
                  ? 'text-orange-500 border-orange-500'
                  : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {filter.name} {filter.count}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white px-6 py-4 border-b border-gray-200">
        <div className="flex justify-end">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for competitors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Table Header */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="grid grid-cols-3 gap-4 p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
            <div className="text-sm font-medium text-gray-700">Change</div>
            <div className="text-sm font-medium text-gray-700">Campaigns</div>
            <div className="text-sm font-medium text-gray-700">Campaigns</div>
          </div>

          {/* Change Entry */}
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4 items-start">
              {/* Change Column */}
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">{changeData.user}</span>
                      <span className="text-sm text-gray-500">• {changeData.action}</span>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">{changeData.date}</div>
                    <div className="text-xs text-gray-500 mb-3">{changeData.email}</div>
                    <div className="text-sm text-orange-500 font-medium cursor-pointer hover:text-orange-600">
                      All changes
                    </div>
                  </div>
                </div>
                <div className="ml-11">
                  <div className="text-sm text-gray-900 font-medium mb-2">
                    {changeData.change}
                  </div>
                </div>
              </div>

              {/* First Campaigns Column */}
              <div>
                <div className="text-sm text-gray-900">{changeData.campaign}</div>
              </div>

              {/* Second Campaigns Column */}
              <div>
                <div className="text-sm text-gray-900">{changeData.brand}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <span>The data can be updated with a slight delay</span>
            <Info className="w-4 h-4" />
          </div>
          <div className="flex items-center space-x-4">
            <span>Time zone for all dates and times: Asia/Kolkata</span>
            <div className="flex items-center space-x-2">
              <span>Number of lines</span>
              <select
                value={linesPerPage}
                onChange={(e) => setLinesPerPage(e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangeHistory;