import React from 'react';
import { FaSearch, FaPhone, FaQrcode, FaEnvelope, FaStar } from 'react-icons/fa';

const SearchSection = ({ 
  searchMode, 
  setSearchMode, 
  searchQuery, 
  setSearchQuery, 
  onSearch, 
  isLoading 
}) => {
  const searchModes = [
    { id: 'phone', label: 'Phone Number', icon: <FaPhone />, placeholder: 'Enter phone number (e.g., +254712345678)' },
    { id: 'reference', label: 'Booking Reference', icon: <FaQrcode />, placeholder: 'Enter reference (e.g., IM-20260110-0003)' },
    { id: 'email', label: 'Email Address', icon: <FaEnvelope />, placeholder: 'Enter email address (e.g., your@email.com)' }
  ];

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  // Optional: Auto-format reference to uppercase (common for IM- refs)
  const handleInputChange = (e) => {
    let value = e.target.value.trim();
    if (searchMode === 'reference') {
      value = value.toUpperCase();
    }
    setSearchQuery(value);
  };

  return (
    <div className="max-w-4xl mx-auto mb-12">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-ceramic-200">
        <h2 className="text-xl font-bold text-ceramic-800 mb-6 text-center">
          Find Your Imani Ceramic Bookings
        </h2>
        
        <div className="space-y-6">
          {/* Search Mode Toggle */}
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            {searchModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => {
                  setSearchMode(mode.id);
                  setSearchQuery(''); // Clear previous query when mode changes
                }}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all shadow-sm ${
                  searchMode === mode.id
                    ? 'bg-ceramic-600 text-white shadow-md'
                    : 'bg-ceramic-50 text-ceramic-700 hover:bg-ceramic-100 border border-ceramic-200'
                }`}
              >
                {mode.icon}
                <span className="font-medium">{mode.label}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ceramic-400">
                <FaSearch />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder={searchModes.find(m => m.id === searchMode)?.placeholder}
                className="w-full pl-12 pr-4 py-4 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 focus:ring-2 focus:ring-ceramic-200 outline-none transition text-lg placeholder-ceramic-400"
              />
            </div>

            <button
              onClick={onSearch}
              disabled={isLoading || !searchQuery.trim()}
              className="px-8 py-4 bg-gradient-to-r from-ceramic-600 to-ceramic-700 text-white rounded-xl font-semibold hover:opacity-90 disabled:opacity-50 transition flex items-center justify-center gap-2 min-w-[140px]"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <FaSearch className="text-xl" />
              )}
              Search
            </button>
          </div>

          {/* Quick Tips & Policy Reminder */}
          <div className="bg-gradient-to-r from-ceramic-50 to-ceramic-100 rounded-xl p-5 border border-ceramic-200">
            <div className="flex items-start gap-4">
              <FaStar className="text-ceramic-600 mt-1 text-xl flex-shrink-0" />
              <div className="text-sm text-ceramic-700 space-y-2">
                <h4 className="font-semibold text-ceramic-800">Quick Tips & Policy</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Use the exact phone number, email, or reference from your confirmation</li>
                  <li>References are usually in format: <strong>IM-YYYYMMDD-XXXX</strong></li>
                  <li>Booking fee (KES 1,000 pp) is deductible from your final bill</li>
                  <li>Need help? WhatsApp: +254 762 196 696</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;