import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaHashtag } from 'react-icons/fa';

const FAQItem = ({ faq, index }) => {
  const [isOpen, setIsOpen] = useState(index === 0);

  // Parse formatted question (convert *text* to bold)
  const parseQuestion = (text) => {
    const parts = text.split(/(\*.*?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('*') && part.endsWith('*')) {
        return <strong key={i} className="text-primary-600">{part.slice(1, -1)}</strong>;
      }
      return part;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-100 to-primary-200 flex items-center justify-center">
              <FaHashtag className="w-4 h-4 text-primary-600" />
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 text-primary-700">
                {faq.category}
              </span>
              <span className="text-sm text-gray-500">#{faq.number}</span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900">
              {parseQuestion(faq.question)}
            </h3>
          </div>
        </div>
        
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 ml-4"
        >
          {isOpen ? (
            <FaChevronUp className="w-5 h-5 text-primary-500" />
          ) : (
            <FaChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6 ml-14">
              <div className="pt-4 border-t border-gray-100">
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
                
                <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500">
                    Last updated: {new Date(faq.updated_at).toLocaleDateString()}
                  </span>
                  {faq.is_active && (
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                      Active
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FAQItem;