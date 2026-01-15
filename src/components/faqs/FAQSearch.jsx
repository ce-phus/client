import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaTimes } from 'react-icons/fa';
import debounce from 'lodash.debounce';

const FAQSearch = ({ onSearch, searchQuery }) => {
  const [inputValue, setInputValue] = useState(searchQuery);

  // Debounce search to avoid too many API calls
  const debouncedSearch = debounce((value) => {
    onSearch(value);
  }, 300);

  useEffect(() => {
    debouncedSearch(inputValue);
    return () => debouncedSearch.cancel();
  }, [inputValue]);

  const clearSearch = () => {
    setInputValue('');
    onSearch('');
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="max-w-3xl mx-auto my-10"
    >
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <FaSearch className="h-5 w-5 text-gray-400" />
        </div>
        
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search for answers..."
          className="block w-full pl-12 pr-12 py-4 text-lg rounded-2xl border-2 border-gray-200 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
        />
        
        {inputValue && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-4 flex items-center"
          >
            <div className="p-1 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
              <FaTimes className="h-4 w-4 text-gray-500" />
            </div>
          </motion.button>
        )}
      </div>
      
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        <span className="text-sm text-gray-500">Try searching for:</span>
        {['booking', 'pricing', 'schedule', 'payment', 'cancellation'].map((term) => (
          <button
            key={term}
            onClick={() => setInputValue(term)}
            className="text-sm px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
          >
            {term}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default FAQSearch;