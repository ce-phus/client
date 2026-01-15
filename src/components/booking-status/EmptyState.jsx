import React from 'react';
import { FaHistory, FaSearch, FaExclamationTriangle, FaSpinner } from 'react-icons/fa';

const EmptyState = ({ type, message, searchQuery }) => {
  const getContent = () => {
    switch (type) {
      case 'loading':
        return {
          icon: <FaSpinner className="animate-spin" />,
          title: 'Loading your bookings...',
          message: 'Please wait while we fetch your booking history'
        };
      case 'error':
        return {
          icon: <FaExclamationTriangle />,
          title: 'Error Loading Bookings',
          message: message || 'Failed to load bookings. Please try again.'
        };
      case 'empty':
      default:
        return {
          icon: <FaHistory />,
          title: searchQuery ? 'No Bookings Found' : 'Find Your Bookings',
          message: searchQuery 
            ? `No bookings found for "${searchQuery}". Please check your search details.`
            : 'Search for your bookings using phone number, email, or booking reference'
        };
    }
  };

  const content = getContent();

  return (
    <div className="text-center py-20 bg-white rounded-2xl shadow-lg border border-ceramic-200">
      <div className={`text-5xl mx-auto mb-4 ${
        type === 'loading' ? 'text-ceramic-600' :
        type === 'error' ? 'text-red-500' :
        'text-ceramic-400'
      }`}>
        {content.icon}
      </div>
      <h3 className="text-xl font-bold text-ceramic-700 mb-2">{content.title}</h3>
      <p className="text-ceramic-600 max-w-md mx-auto">{content.message}</p>
    </div>
  );
};

export default EmptyState;