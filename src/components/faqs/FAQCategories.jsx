import React from 'react';
import { motion } from 'framer-motion';
import { FaTag, FaSpinner } from 'react-icons/fa';

const FAQCategories = ({ categories, selectedCategory, onSelectCategory, loading }) => {
  const allCategories = ['all', ...categories];
  console.log("Categories: ", categories)

  const getCategoryIcon = (category) => {
    const cat = category.toLowerCase().trim();

    if (cat === 'all') return '🌟';
    if (cat.includes('after the session')) return '🏺';
    if (cat.includes('beginner')) return '🌱';
    if (cat.includes('booking')) return '📅';
    if (cat.includes('delivery') || cat.includes('collection')) return '🚚';
    if (cat.includes('package') || cat.includes('difference')) return '⚖️';
    if (cat.includes('payment')) return '💳';
    if (cat.includes('visitor') || cat.includes('shipping')) return '✈️';

    return '📌'; // fallback
    };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-center h-64">
          <FaSpinner className="w-8 h-8 text-primary-500 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-2xl shadow-lg p-6 sticky top-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <FaTag className="w-5 h-5 text-primary-500" />
        <h2 className="text-xl font-bold text-gray-800">Categories</h2>
      </div>
      
      <div className="space-y-2">
        {allCategories.map((category, index) => (
          <motion.button
            key={category}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            onClick={() => onSelectCategory(category)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-[rgb(var(--color-ceramic-600))] to-[rgb(var(--color-ceramic-700))] text-white shadow-lg'
                : 'hover:bg-gray-50 hover:shadow-md text-gray-700'
            }`}
          >
            <span className="text-lg">{getCategoryIcon(category)}</span>
            <span className="font-medium capitalize">
              {category === 'all' ? 'All Questions' : category}
            </span>
            {selectedCategory === category && (
              <motion.div
                layoutId="activeCategory"
                className="ml-auto w-2 h-2 bg-white rounded-full"
              />
            )}
          </motion.button>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl border border-primary-100">
        <h3 className="font-semibold text-gray-800 mb-2">Can't find your answer?</h3>
        <p className="text-sm text-gray-600">
          Browse through our categories or use the search bar above. 
          Still can't find what you're looking for? Contact our support team!
        </p>
      </div>
    </motion.div>
  );
};

export default FAQCategories;