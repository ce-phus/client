import React from 'react';
import { motion } from 'framer-motion';
import {
  FaClock,
  FaUsers,
  FaWheelchair,
  FaHands,
  FaPalette,
  FaStar,
  FaFire,
  FaLeaf,
  FaGem,
  FaWater,
  FaMagic
} from 'react-icons/fa';
import { TbRotateDot } from "react-icons/tb";
import { wheel, wheel1, painting, hbuilding } from '../../assets';

const PackageCard = ({ package: pkg, onClick }) => {
  // Get icon based on package type
  const getPackageIcon = () => {
    switch (pkg.package_type) {
      case 'wheel_throwing':
        return <TbRotateDot className="text-3xl text-purple-600" />;
      case 'hand_building':
        return <FaHands className="text-3xl text-amber-600" />;
      case 'combo':
        return <FaStar className="text-3xl text-pink-600" />;
      case 'painting':
        return <FaPalette className="text-3xl text-blue-600" />;
      case 'hobbyist':
        return <FaGem className="text-3xl text-emerald-600" />;
      case 'colored_clay':
        return <FaWater className="text-3xl text-cyan-600" />;
      default:
        return <FaMagic className="text-3xl text-ceramic-600" />;
    }
  };

  // Map package type to real pottery image URLs
  const getHeaderImage = () => {
    const images = {
      wheel_throwing: wheel,
      hand_building: "http://ceramike.com/wp-content/uploads/2022/08/12-Techniques-For-Hand-Building-Clay-And-Coil-Pottery.jpg",
      combo: "https://coursehorse.imgix.net/images/course/481/main/Choplet%20Ceramic%20Studio%20Kids%20%20Family%20Pottery%20Wheel%20and%20Hand%20Building.png?auto=format%2Cenhance%2Ccompress&crop=entropy&fit=crop&h=630&ixlib=php-1.2.1&q=90&w=1200",
      painting: painting,
      hobbyist: "https://www.districtclaycenter.com/uploads/8/1/3/5/81353894/dc-grand-opening-8675_orig.jpg",
      colored_clay: "https://ceramicartsnetwork.org/images/default-source/backgrounds/campbell-colored-clay.jpeg?sfvrsn=c9580249_1",
      academy: hbuilding,// fallback
    };

    return images[pkg.package_type] || hbuilding // default fallback
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-2xl shadow-lg border border-ceramic-200 overflow-hidden cursor-pointer h-full"
      onClick={onClick}
    >
      {/* Real Image Header */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={getHeaderImage()}
          alt={`${pkg.name} pottery experience`}
          className="w-full h-full object-cover"
        />
        
        {/* Subtle dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Package Type Badge */}
        <div className="absolute top-4 left-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/30 backdrop-blur-md rounded-full border border-white/20">
            {getPackageIcon()}
            <span className="text-white font-semibold text-sm drop-shadow-md">
              {pkg.package_type_display}
            </span>
          </div>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-4 right-4">
          <div className="px-4 py-2 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl">
            <div className="text-2xl font-bold text-gray-900">
              KES {parseFloat(pkg.price).toLocaleString()}
            </div>
            <div className="text-xs text-gray-700">per person</div>
          </div>
        </div>
      </div>

      {/* Package Details */}
      <div className="p-6">
        {/* Package Name and Code */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{pkg.name}</h3>
            <p className="text-sm text-ceramic-600 font-mono">{pkg.code}</p>
          </div>
          {pkg.requires_wheel && (
            <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              Wheel Required
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-6 line-clamp-2">
          {pkg.description || 'Experience the art of ceramics with expert guidance.'}
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-ceramic-100 rounded-lg">
              <FaClock className="text-ceramic-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-800">Duration</div>
              <div className="text-xs text-gray-600">{pkg.duration_display}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-2 bg-ceramic-100 rounded-lg">
              <FaUsers className="text-ceramic-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-800">Max Group</div>
              <div className="text-xs text-gray-600">{pkg.max_participants} people</div>
            </div>
          </div>

          {pkg.clay_weight_kg && (
            <div className="flex items-center gap-2">
              <div className="p-2 bg-ceramic-100 rounded-lg">
                <FaLeaf className="text-ceramic-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-800">Clay</div>
                <div className="text-xs text-gray-600">{pkg.clay_weight_kg} kg</div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2">
            <div className="p-2 bg-ceramic-100 rounded-lg">
              <FaFire className="text-ceramic-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-800">Experience</div>
              <div className="text-xs text-gray-600">
                {pkg.package_type === 'wheel_throwing' ? 'Structured' : 'Flexible'}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Features */}
        {pkg.display_features && (
          <div className="mb-6">
            <div className="text-sm font-medium text-gray-700 mb-2">Includes:</div>
            <div className="flex flex-wrap gap-2">
              {pkg.display_features.split(',').slice(0, 3).map((feature, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-ceramic-50 text-ceramic-700 rounded text-xs"
                >
                  {feature.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* View Details Button */}
        <button
          className="w-full py-3 bg-gradient-to-r from-ceramic-600 to-ceramic-700 text-white rounded-xl font-medium hover:opacity-90 transition"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        >
          View Details & Book
        </button>
      </div>
    </motion.div>
  );
};

export default PackageCard;