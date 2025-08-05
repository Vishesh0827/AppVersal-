import React from 'react';
import { Search, Download, Filter, Columns, ChevronDown } from 'lucide-react';

const DataTable = () => {
  const tableData = [
    {
      name: 'Default...',
      assets: ['📱', '📱', '📱', '📱', '📱'],
      ads: 3,
      creative: 'Default product page',
      placement: 'Search result',
      spend: '$0.00',
      spendPercent: '0%',
      impressions: 0
    },
    {
      name: 'Default...',
      assets: ['📱', '📱', '📱', '📱', '📱'],
      ads: 3,
      creative: 'Default product page',
      placement: 'Search result',
      spend: '$0.00',
      spendPercent: '0%',
      impressions: 0
    },
    {
      name: 'Default...',
      assets: ['📱', '📱', '📱', '📱', '📱'],
      ads: 3,
      creative: 'Default product page',
      placement: 'Search result',
      spend: '$0.00',
      spendPercent: '0%',
      impressions: 0
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button className="bg-orange-500 text-white px-3 py-1 rounded text-sm flex items-center space-x-1">
              <span>Actions</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="border border-gray-300 text-gray-700 px-3 py-1 rounded text-sm flex items-center space-x-1">
              <span>Rules</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Filters</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
            <Columns className="w-4 h-4" />
            <span className="text-sm">Columns</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="pl-9 pr-4 py-1 border border-gray-300 rounded text-sm w-40"
            />
          </div>
          
          <button className="text-gray-600 hover:text-gray-800">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">
                <input type="checkbox" className="mr-2" />
              </th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">Ad Group Name</th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">Assets</th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase"># of ads</th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">Creative source</th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">Ad placement</th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">Spend</th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">Spend %</th>
              <th className="text-left p-3 text-xs font-medium text-gray-500 uppercase">Impressions</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3">
                  <input type="checkbox" />
                </td>
                <td className="p-3 text-sm text-gray-900">{row.name}</td>
                <td className="p-3">
                  <div className="flex space-x-1">
                    {row.assets.map((asset, i) => (
                      <div key={i} className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">
                        {asset}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="p-3 text-sm text-gray-900">{row.ads}</td>
                <td className="p-3 text-sm text-gray-900">{row.creative}</td>
                <td className="p-3 text-sm text-gray-900">{row.placement}</td>
                <td className="p-3 text-sm text-gray-900">{row.spend}</td>
                <td className="p-3 text-sm text-gray-900">{row.spendPercent}</td>
                <td className="p-3 text-sm text-gray-900">{row.impressions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;