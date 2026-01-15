import React from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaWheelchair, FaHands, FaPalette, FaStar, FaGem, FaWater } from 'react-icons/fa';
import { TbRotateDot } from "react-icons/tb";

const PackageFilters = ({ filters, onFilterChange, packages }) => {
  // Get unique package types
  const packageTypes = [...new Set(packages.map(pkg => pkg.package_type))];
  
  // Get price range
  const prices = packages.map(pkg => parseFloat(pkg.price));
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'wheel_throwing': return <TbRotateDot className="text-purple-600" />;
      case 'hand_building': return <FaHands className="text-amber-600" />;
      case 'combo': return <FaStar className="text-pink-600" />;
      case 'painting': return <FaPalette className="text-blue-600" />;
      case 'hobbyist': return <FaGem className="text-emerald-600" />;
      case 'colored_clay': return <FaWater className="text-cyan-600" />;
      default: return <FaStar className="text-ceramic-600" />;
    }
  };

  const getTypeDisplayName = (type) => {
    const names = {
      'wheel_throwing': 'Wheel Throwing',
      'hand_building': 'Hand Building',
      'combo': 'Combo Package',
      'painting': 'Painting/Glazing',
      'hobbyist': 'Hobbyist',
      'colored_clay': 'Colored Clay'
    };
    return names[type] || type;
  };

  const clearFilters = () => {
    onFilterChange({
      packageType: null,
      requiresWheel: null,
      minPrice: null,
      maxPrice: null
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-ceramic-200">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-ceramic-100 rounded-lg">
          <FaFilter className="text-ceramic-600" />
        </div>
        <h3 className="text-lg font-bold text-ceramic-800">Filter Packages</h3>
      </div>

      {/* Active Filters */}
      {(filters.packageType || filters.requiresWheel !== null || filters.minPrice || filters.maxPrice) && (
        <div className="mb-6 p-3 bg-ceramic-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-ceramic-700">Active Filters:</span>
            <button
              onClick={clearFilters}
              className="text-sm text-ceramic-600 hover:text-ceramic-800"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.packageType && (
              <span className="px-2 py-1 bg-ceramic-100 text-ceramic-700 rounded text-xs">
                {getTypeDisplayName(filters.packageType)}
              </span>
            )}
            {filters.requiresWheel !== null && (
              <span className="px-2 py-1 bg-ceramic-100 text-ceramic-700 rounded text-xs">
                {filters.requiresWheel ? 'Wheel Required' : 'No Wheel'}
              </span>
            )}
            {(filters.minPrice || filters.maxPrice) && (
              <span className="px-2 py-1 bg-ceramic-100 text-ceramic-700 rounded text-xs">
                KES {filters.minPrice || minPrice} - {filters.maxPrice || maxPrice}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Package Type Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-ceramic-800 mb-3">Package Type</h4>
        <div className="space-y-2">
          <button
            onClick={() => onFilterChange({ packageType: null })}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition ${
              !filters.packageType
                ? 'bg-ceramic-100 text-ceramic-800'
                : 'hover:bg-ceramic-50 text-ceramic-600'
            }`}
          >
            <FaStar className="text-ceramic-500" />
            <span>All Packages</span>
          </button>
          
          {packageTypes.map((type) => (
            <button
              key={type}
              onClick={() => onFilterChange({ packageType: type })}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition ${
                filters.packageType === type
                  ? 'bg-ceramic-100 text-ceramic-800'
                  : 'hover:bg-ceramic-50 text-ceramic-600'
              }`}
            >
              {getTypeIcon(type)}
              <span>{getTypeDisplayName(type)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Wheel Requirement Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-ceramic-800 mb-3">Wheel Requirement</h4>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onFilterChange({ requiresWheel: true })}
            className={`px-3 py-2 rounded-lg transition ${
              filters.requiresWheel === true
                ? 'bg-purple-100 text-purple-800 border border-purple-300'
                : 'hover:bg-ceramic-50 text-ceramic-600 border border-ceramic-200'
            }`}
          >
            With Wheel
          </button>
          <button
            onClick={() => onFilterChange({ requiresWheel: false })}
            className={`px-3 py-2 rounded-lg transition ${
              filters.requiresWheel === false
                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                : 'hover:bg-ceramic-50 text-ceramic-600 border border-ceramic-200'
            }`}
          >
            No Wheel
          </button>
          <button
            onClick={() => onFilterChange({ requiresWheel: null })}
            className={`col-span-2 px-3 py-2 rounded-lg transition ${
              filters.requiresWheel === null
                ? 'bg-ceramic-100 text-ceramic-800'
                : 'hover:bg-ceramic-50 text-ceramic-600'
            }`}
          >
            Show All
          </button>
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-ceramic-800 mb-3">Price Range</h4>
        <div className="space-y-3">
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={(e) => onFilterChange({ minPrice: e.target.value ? parseInt(e.target.value) : null })}
              className="w-full px-3 py-2 border border-ceramic-300 rounded-lg focus:border-ceramic-500 outline-none"
              min={minPrice}
              max={maxPrice}
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={(e) => onFilterChange({ maxPrice: e.target.value ? parseInt(e.target.value) : null })}
              className="w-full px-3 py-2 border border-ceramic-300 rounded-lg focus:border-ceramic-500 outline-none"
              min={minPrice}
              max={maxPrice}
            />
          </div>
          <div className="text-sm text-ceramic-600 text-center">
            Range: KES {minPrice.toLocaleString()} - {maxPrice.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Package Counts */}
      <div className="p-4 bg-ceramic-50 rounded-xl">
        <h4 className="font-medium text-ceramic-800 mb-2">Package Overview</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-ceramic-600">Total Packages:</span>
            <span className="font-medium">{packages.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ceramic-600">With Wheel:</span>
            <span className="font-medium">
              {packages.filter(p => p.requires_wheel).length}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-ceramic-600">Hand Building:</span>
            <span className="font-medium">
              {packages.filter(p => !p.requires_wheel).length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageFilters;