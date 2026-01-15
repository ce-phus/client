import React from 'react';
import { motion } from 'framer-motion';
import { FaQuestionCircle, FaEnvelope } from 'react-icons/fa';

const FAQHeader = ({ faqCount, onContactClick }) => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-1 mt-20"
    >
      <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-primary-100 to-primary-200 rounded-2xl mb-6">
        <FaQuestionCircle className="w-12 h-12 text-primary-600" />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        How can we help you?
      </h1>
      
      <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
        Find answers to common questions about our services, booking process, 
        and policies. We're here to help you make the most of your experience.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <div className="bg-white rounded-full px-6 py-2 shadow-lg border border-gray-200">
          <span className="text-gray-700 font-medium">
            {faqCount} Questions Answered
          </span>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContactClick}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[rgb(var(--color-ceramic-600))] to-[rgb(var(--color-ceramic-700))] text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transition-all duration-300"
        >
          <FaEnvelope />
          Contact Support
        </motion.button>
      </div>
    </motion.div>
  );
};

export default FAQHeader;