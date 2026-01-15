import React from 'react';
import { motion } from 'framer-motion';
import FAQItem from './FAQItem';
import { FaSearch, FaSadTear } from 'react-icons/fa';

const FAQList = ({ faqs, loading, searchQuery, selectedCategory }) => {
  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (faqs.length === 0) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl shadow-lg p-12 text-center"
      >
        <div className="flex flex-col items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center mb-6">
            {searchQuery ? (
              <FaSearch className="w-12 h-12 text-gray-400" />
            ) : (
              <FaSadTear className="w-12 h-12 text-gray-400" />
            )}
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {searchQuery 
              ? `No results for "${searchQuery}"`
              : selectedCategory !== 'all'
                ? `No questions in "${selectedCategory}" category`
                : 'No FAQs available'
            }
          </h3>
          
          <p className="text-gray-600 max-w-md mx-auto mb-6">
            {searchQuery
              ? 'Try searching with different keywords or browse through our categories.'
              : 'Check back later or contact our support team for assistance.'
            }
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold text-gray-900">
          {selectedCategory === 'all' ? 'All Questions' : selectedCategory}
          <span className="text-primary-500 ml-2">({faqs.length})</span>
        </h2>
        
        <div className="text-sm text-gray-500">
          Showing {faqs.length} of {faqs.length} questions
        </div>
      </div>
      
      {faqs.map((faq, index) => (
        <FAQItem key={faq.id} faq={faq} index={index} />
      ))}
      
      <div className="text-center mt-8">
        <p className="text-gray-600">
          Found {faqs.length} answer{faqs.length !== 1 ? 's' : ''}. 
          Still have questions?{' '}
          <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
            Contact our support team →
          </button>
        </p>
      </div>
    </motion.div>
  );
};

export default FAQList;