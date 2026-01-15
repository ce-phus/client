import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';

import { FAQHeader, FAQContactForm, FAQCategories, FAQList, FAQSearch, LoadingSpinner, ErrorMessage } from "../components"
import toast from 'react-hot-toast';
import { getFAQs, getFAQCategories } from "../actions/contactActions"

const FAQPage = () => {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);

  // Get state from Redux store
  const { 
    faqs, 
    loading, 
    error, 
    categories, 
    categoriesLoading 
  } = useSelector((state) => state.faqs);
  console.log("FAQs: ", faqs)

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    try {
      await dispatch(getFAQs());
      await dispatch(getFAQCategories());ß
    } catch (err) {
      toast.error('Failed to load FAQs');
    }
  };

  // Filter FAQs based on category and search
  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setSelectedCategory('all');
  };

  const handleContactSubmit = () => {
    setShowContactForm(false);
    toast.success('Message sent successfully!');
  };

  if (loading && faqs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error && faqs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <ErrorMessage 
          message="Failed to load FAQs"
          onRetry={loadFAQs}
        />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      {/* Header */}
      <FAQHeader 
        faqCount={faqs.length}
        onContactClick={() => setShowContactForm(true)}
      />

      {/* Search Bar */}
      <FAQSearch 
        onSearch={handleSearch}
        searchQuery={searchQuery}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <FAQCategories 
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
            loading={categoriesLoading}
          />
        </div>

        {/* FAQ List */}
        <div className="lg:col-span-3">
          <FAQList 
            faqs={filteredFAQs}
            loading={loading && faqs.length > 0}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
          />
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <FAQContactForm
          onClose={() => setShowContactForm(false)}
          onSubmit={handleContactSubmit}
        />
      )}

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowContactForm(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-primary-500 to-primary-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-50"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </motion.button>
    </motion.div>
  );
};
export default FAQPage;