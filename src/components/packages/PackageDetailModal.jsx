import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaTimes,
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
  FaMagic,
  FaCheckCircle,
  FaCalendarAlt,
  FaShoppingCart,
  FaShareAlt,
  FaHeart
} from 'react-icons/fa';
import { TbRotateDot } from "react-icons/tb";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import QuickBookingModal from '../QuickBookingModal';

const PackageDetailModal = ({ isOpen, onClose, package: pkg }) => {
  const navigate = useNavigate();
  const [selectedPeople, setSelectedPeople] = useState(1);
  const [showQuickBooking, setShowQuickBooking] = useState(false);


  if (!isOpen || !pkg) return null;

  // Get icon based on package type
  const getPackageIcon = () => {
    switch (pkg.package_type) {
      case 'wheel_throwing':
        return <TbRotateDot className="text-4xl text-purple-600" />;
      case 'hand_building':
        return <FaHands className="text-4xl text-amber-600" />;
      case 'combo':
        return <FaStar className="text-4xl text-pink-600" />;
      case 'painting':
        return <FaPalette className="text-4xl text-blue-600" />;
      case 'hobbyist':
        return <FaGem className="text-4xl text-emerald-600" />;
      case 'colored_clay':
        return <FaWater className="text-4xl text-cyan-600" />;
      default:
        return <FaMagic className="text-4xl text-ceramic-600" />;
    }
  };

  const handleBookNow = () => {
    setShowQuickBooking(true);
  };

  const handleShare = () => {
    const shareText = `Check out ${pkg.name} at Imani Ceramics! ${pkg.description?.substring(0, 100)}...`;
    
    if (navigator.share) {
      navigator.share({
        title: pkg.name,
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${pkg.name} - ${window.location.href}`);
      toast.success('Package link copied to clipboard!');
    }
  };

  const features = pkg.display_features ? pkg.display_features.split(',').map(f => f.trim()) : [];

  return (
    <>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white z-10 border-b border-ceramic-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {getPackageIcon()}
              <div>
                <h2 className="text-2xl font-bold text-ceramic-800">{pkg.name}</h2>
                <p className="text-ceramic-600">{pkg.package_type_display} • {pkg.code}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-ceramic-500 hover:text-ceramic-700 rounded-full hover:bg-ceramic-100"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Package Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div>
                <h3 className="text-lg font-bold text-ceramic-800 mb-4">About This Experience</h3>
                <p className="text-ceramic-700 leading-relaxed">
                  {pkg.description || 'Immerse yourself in the art of ceramics with this hands-on experience. Perfect for beginners and enthusiasts alike.'}
                </p>
                {pkg.display_suggestion && (
                  <div className="mt-4 p-4 bg-ceramic-50 rounded-xl border border-ceramic-200">
                    <p className="text-ceramic-600 italic">💡 {pkg.display_suggestion}</p>
                  </div>
                )}
              </div>

              {/* Features */}
              {features.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-ceramic-800 mb-4">What's Included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-ceramic-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications */}
              <div>
                <h3 className="text-lg font-bold text-ceramic-800 mb-4">Package Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-ceramic-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <FaClock className="text-ceramic-600" />
                      <div className="font-medium text-ceramic-800">Duration</div>
                    </div>
                    <p className="text-ceramic-700">{pkg.duration_display}</p>
                  </div>

                  <div className="bg-ceramic-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <FaUsers className="text-ceramic-600" />
                      <div className="font-medium text-ceramic-800">Group Size</div>
                    </div>
                    <p className="text-ceramic-700">Up to {pkg.max_participants} people</p>
                  </div>

                  {pkg.clay_weight_kg && (
                    <div className="bg-ceramic-50 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <FaLeaf className="text-ceramic-600" />
                        <div className="font-medium text-ceramic-800">Clay Included</div>
                      </div>
                      <p className="text-ceramic-700">{pkg.clay_weight_kg} kg premium clay</p>
                    </div>
                  )}

                  <div className="bg-ceramic-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <FaFire className="text-ceramic-600" />
                      <div className="font-medium text-ceramic-800">Skill Level</div>
                    </div>
                    <p className="text-ceramic-700">
                      {pkg.package_type === 'hobbyist' ? 'Intermediate/Advanced' : 'All Levels Welcome'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Summary */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-gradient-to-br from-ceramic-50 to-ceramic-100 rounded-2xl p-6 border border-ceramic-300">
                <h3 className="text-lg font-bold text-ceramic-800 mb-4">Booking Summary</h3>
                
                <div className="space-y-4">
                  {/* People Selector */}
                  <div>
                    <label className="block text-sm font-medium text-ceramic-700 mb-2">
                      Number of People
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSelectedPeople(Math.max(1, selectedPeople - 1))}
                        disabled={selectedPeople <= 1}
                        className="w-10 h-10 rounded-lg border-2 border-ceramic-300 disabled:opacity-50 hover:bg-ceramic-50"
                      >
                        -
                      </button>
                      <div className="flex-1 text-center">
                        <div className="text-2xl font-bold text-ceramic-800">{selectedPeople}</div>
                        <div className="text-sm text-ceramic-600">
                          Max: {pkg.max_participants}
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedPeople(Math.min(pkg.max_participants, selectedPeople + 1))}
                        disabled={selectedPeople >= pkg.max_participants}
                        className="w-10 h-10 rounded-lg border-2 border-ceramic-300 disabled:opacity-50 hover:bg-ceramic-50"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-ceramic-600">Package Price</span>
                      <span className="font-medium">KES {parseFloat(pkg.price).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ceramic-600">× {selectedPeople} people</span>
                      <span className="font-medium">KES {(parseFloat(pkg.price) * selectedPeople).toLocaleString()}</span>
                    </div>
                    <div className="pt-3 border-t border-ceramic-300">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-ceramic-700">
                          KES {(parseFloat(pkg.price) * selectedPeople).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3 pt-4">
                    <button
                      onClick={handleBookNow}
                      className="px-2 py-2 bg-gradient-to-r from-[rgb(var(--color-ceramic-600))] to-[rgb(var(--color-ceramic-700))] text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 w-full"
                    >
                      <FaCalendarAlt />
                      Book This Package
                    </button>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={handleShare}
                        className="flex-1 py-3 border-2 border-ceramic-300 text-ceramic-700 rounded-xl font-medium hover:bg-ceramic-50 transition flex items-center justify-center gap-2"
                      >
                        <FaShareAlt />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-white rounded-2xl p-6 border border-ceramic-200">
                <h4 className="font-bold text-ceramic-800 mb-3">Important Notes</h4>
                <ul className="space-y-2 text-sm text-ceramic-600">
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>All materials and equipment provided</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Expert guidance included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Take home your finished pieces</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Booking deposit required</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>

        <QuickBookingModal
        isOpen={showQuickBooking}
        onClose={() => setShowQuickBooking(false)}
        package={pkg}
        />
    </>
  );
};

export default PackageDetailModal;