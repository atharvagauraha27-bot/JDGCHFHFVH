import { Search } from 'lucide-react';
import { STATES, DISTRICTS } from '../data/mockData';

interface FiltersProps {
  selectedState: string;
  selectedDistrict: string;
  searchQuery: string;
  onStateChange: (state: string) => void;
  onDistrictChange: (district: string) => void;
  onSearchChange: (query: string) => void;
}

export default function Filters({
  selectedState,
  selectedDistrict,
  searchQuery,
  onStateChange,
  onDistrictChange,
  onSearchChange,
}: FiltersProps) {
  const districts = selectedState ? DISTRICTS[selectedState] || [] : [];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Filter Projects</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search by Project ID
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="e.g., PROJ-2024-001"
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>
          <select
            value={selectedState}
            onChange={(e) => {
              onStateChange(e.target.value);
              onDistrictChange('');
            }}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer"
          >
            <option value="">All States</option>
            {STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            District
          </label>
          <select
            value={selectedDistrict}
            onChange={(e) => onDistrictChange(e.target.value)}
            disabled={!selectedState}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">All Districts</option>
            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(selectedState || selectedDistrict || searchQuery) && (
        <div className="mt-4 flex items-center gap-2">
          <span className="text-sm text-gray-600">Active Filters:</span>
          {selectedState && (
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              {selectedState}
            </span>
          )}
          {selectedDistrict && (
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              {selectedDistrict}
            </span>
          )}
          {searchQuery && (
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              ID: {searchQuery}
            </span>
          )}
          <button
            onClick={() => {
              onStateChange('');
              onDistrictChange('');
              onSearchChange('');
            }}
            className="ml-auto text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
}
