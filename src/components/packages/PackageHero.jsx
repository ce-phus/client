import React from 'react';
import { motion } from 'framer-motion';
import { FaPalette, FaHands, FaWheelchair, FaStar, FaFire } from 'react-icons/fa';

const PackageHero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-12"
    >
      <div className="inline-flex items-center gap-4 mb-6">
        <div className="p-4 bg-ceramic-500 rounded-2xl shadow-lg">
          <FaPalette className="text-3xl text-ceramic-50" />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-ceramic-800">
            Choose Your Ceramic Journey
          </h1>
          <p className="text-ceramic-600 mt-2">From first touch of clay to masterpiece creation</p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-8">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl p-4 shadow-md border border-ceramic-200"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-ceramic-100 rounded-lg">
              <FaHands className="text-ceramic-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-ceramic-800">Hands-On</div>
              <div className="text-sm text-ceramic-600">Learn by doing</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl p-4 shadow-md border border-ceramic-200"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-ceramic-100 rounded-lg">
              <FaWheelchair className="text-ceramic-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-ceramic-800">Wheel & Hand</div>
              <div className="text-sm text-ceramic-600">All techniques</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl p-4 shadow-md border border-ceramic-200"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-ceramic-100 rounded-lg">
              <FaStar className="text-ceramic-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-ceramic-800">Expert Guidance</div>
              <div className="text-sm text-ceramic-600">Professional artists</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl p-4 shadow-md border border-ceramic-200"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-ceramic-100 rounded-lg">
              <FaFire className="text-ceramic-600" />
            </div>
            <div className="text-left">
              <div className="font-bold text-ceramic-800">Take Home</div>
              <div className="text-sm text-ceramic-600">Your creation</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PackageHero;