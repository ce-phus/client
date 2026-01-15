import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFilter, FaSpinner, FaSearch, FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { PackageCard, PackageComparison, PackageFilters, PackageDetailModal, PackageHero } from '../components';
import { fetchPackages, updatePackageFilters } from "../actions/packageActions"

const PackageUI = () => {
  const dispatch = useDispatch();
  const { packages, loading, error, filters } = useSelector(state => state.packages);
  
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('price'); // 'price', 'name', 'duration'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc', 'desc'
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch packages on mount
  useEffect(() => {
    dispatch(fetchPackages());
  }, [dispatch]);

  // Show error toast if any
  useEffect(() => {
    if (error) {
      toast.error(error.message || 'Failed to load packages');
    }
  }, [error]);

  // Filter and sort packages
  const filteredAndSortedPackages = React.useMemo(() => {
    let filtered = [...packages];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(pkg =>
        pkg.name.toLowerCase().includes(query) ||
        pkg.description?.toLowerCase().includes(query) ||
        pkg.package_type_display?.toLowerCase().includes(query)
      );
    }

    // Apply package type filter
    if (filters.packageType) {
      filtered = filtered.filter(pkg => pkg.package_type === filters.packageType);
    }

    // Apply wheel requirement filter
    if (filters.requiresWheel !== null) {
      filtered = filtered.filter(pkg => pkg.requires_wheel === filters.requiresWheel);
    }

    // Apply price range filter
    if (filters.minPrice !== null) {
      filtered = filtered.filter(pkg => pkg.price >= filters.minPrice);
    }
    if (filters.maxPrice !== null) {
      filtered = filtered.filter(pkg => pkg.price <= filters.maxPrice);
    }

    // Sort packages
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'price':
          aValue = parseFloat(a.price);
          bValue = parseFloat(b.price);
          break;
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'duration':
          // Sort by fixed duration first, then max duration
          aValue = a.has_fixed_duration ? parseFloat(a.fixed_duration_hours) : parseFloat(a.max_duration_hours || 0);
          bValue = b.has_fixed_duration ? parseFloat(b.fixed_duration_hours) : parseFloat(b.max_duration_hours || 0);
          break;
        default:
          aValue = parseFloat(a.price);
          bValue = parseFloat(b.price);
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [packages, filters, searchQuery, sortBy, sortOrder]);

  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg);
    setShowDetailModal(true);
  };

  const handleFilterChange = (newFilters) => {
    dispatch(updatePackageFilters(newFilters));
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ceramic-50 to-white pt-20">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-ceramic-100 to-ceramic-200 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-ceramic-200 to-ceramic-300 rounded-full translate-x-1/3 translate-y-1/3 opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative">
        {/* Hero Section */}
        <PackageHero />

        {/* Main Content */}
        <div className="lg:grid lg:grid-cols-4 gap-8 mt-12">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <PackageFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                packages={packages}
              />
            </div>
          </div>

          {/* Packages Grid */}
          <div className="lg:col-span-3">
            {/* Search and Sort Bar */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-ceramic-200">
              <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                {/* Search Input */}
                <div className="flex-1 w-full md:w-auto">
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-ceramic-400">
                      <FaSearch />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search packages by name or description..."
                      className="w-full pl-12 pr-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 focus:ring-2 focus:ring-ceramic-200 outline-none transition"
                    />
                  </div>
                </div>

                {/* Sort Options */}
                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 focus:ring-2 focus:ring-ceramic-200 outline-none bg-white"
                  >
                    <option value="price">Sort by Price</option>
                    <option value="name">Sort by Name</option>
                    <option value="duration">Sort by Duration</option>
                  </select>

                  <button
                    onClick={toggleSortOrder}
                    className="p-3 border-2 border-ceramic-300 rounded-xl hover:bg-ceramic-50 transition"
                  >
                    {sortOrder === 'asc' ? <FaSortAmountDown /> : <FaSortAmountUp />}
                  </button>

                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden p-3 border-2 border-ceramic-300 rounded-xl hover:bg-ceramic-50 transition"
                  >
                    <FaFilter />
                  </button>
                </div>
              </div>

              {/* Results Count */}
              <div className="mt-6 pt-6 border-t border-ceramic-200">
                <p className="text-ceramic-700">
                  Showing <span className="font-bold">{filteredAndSortedPackages.length}</span> of{' '}
                  <span className="font-bold">{packages.length}</span> packages
                </p>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="text-center py-20">
                <FaSpinner className="animate-spin text-4xl text-ceramic-600 mx-auto mb-4" />
                <p className="text-ceramic-600">Loading ceramic experiences...</p>
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="text-center py-20 bg-white rounded-2xl shadow-lg border border-ceramic-200">
                <div className="text-5xl text-red-500 mx-auto mb-4">⚠️</div>
                <h3 className="text-xl font-bold text-ceramic-800 mb-2">Failed to Load Packages</h3>
                <p className="text-ceramic-600">{error.message || 'Please try again later'}</p>
              </div>
            )}

            {/* Packages Grid */}
            {!loading && !error && (
              <AnimatePresence>
                {filteredAndSortedPackages.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-2xl shadow-lg border border-ceramic-200">
                    <div className="text-5xl text-ceramic-400 mx-auto mb-4">🎨</div>
                    <h3 className="text-xl font-bold text-ceramic-800 mb-2">No Packages Found</h3>
                    <p className="text-ceramic-600">Try adjusting your filters or search terms</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredAndSortedPackages.map((pkg, index) => (
                      <motion.div
                        key={pkg.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <PackageCard
                          package={pkg}
                          onClick={() => handlePackageSelect(pkg)}
                        />
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            )}

            {/* Feature Comparison (Optional) */}
            {!loading && !error && filteredAndSortedPackages.length > 1 && (
              <div className="mt-12 pt-12 border-t border-ceramic-200">
                <h3 className="text-2xl font-bold text-ceramic-800 mb-6 text-center">
                  Package Comparison Guide
                </h3>
                <div className="bg-gradient-to-r from-ceramic-50 to-ceramic-100 rounded-2xl p-6 border border-ceramic-200">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-4">
                      <div className="text-2xl text-ceramic-600 mb-2">🎯</div>
                      <p className="text-sm text-ceramic-700">
                        <strong>Wheel Packages</strong> are time-limited and require booking specific slots
                      </p>
                    </div>
                    <div className="p-4">
                      <div className="text-2xl text-ceramic-600 mb-2">🖐️</div>
                      <p className="text-sm text-ceramic-700">
                        <strong>Hand Building</strong> offers flexible duration with no wheel limitations
                      </p>
                    </div>
                    <div className="p-4">
                      <div className="text-2xl text-ceramic-600 mb-2">🎨</div>
                      <p className="text-sm text-ceramic-700">
                        <strong>Painting Packages</strong> are perfect for decorating pre-made pieces
                      </p>
                    </div>
                    <div className="p-4">
                      <div className="text-2xl text-ceramic-600 mb-2">🌟</div>
                      <p className="text-sm text-ceramic-700">
                        <strong>Combo Packages</strong> give you the best of both worlds
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Package Detail Modal */}
      <PackageDetailModal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        package={selectedPackage}
      />
    </div>
  );
};

export default PackageUI;