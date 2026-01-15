import { motion } from 'framer-motion';
import { FaHands, FaPalette, FaFire, FaClock, FaUsers } from 'react-icons/fa';
import { TbRotateDot } from "react-icons/tb";
import { wheel, hbuilding, painting, imanistudio, wheel1 } from '../assets';

const Studio = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-ceramic-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-ceramic-800 mb-6">
            About Imani Ceramic Studio
          </h2>
          <p className="text-xl text-ceramic-700 max-w-3xl mx-auto">
            A welcoming creative space in Nairobi where beginners and experienced potters come together to work with clay.
          </p>
        </motion.div>

        {/* Process Highlights */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }} 
            initial={{ opacity: 0, y: 20 }} 
            className="text-center bg-white p-6 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
              <img 
                src={wheel}
                alt="People enjoying a therapeutic pottery session at Imani Ceramic Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <TbRotateDot className="text-5xl text-ceramic-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-ceramic-800 mb-2">Wheel Throwing</h3>
            <p className="text-ceramic-600">Professional wheels with hands-on guidance</p>
          </motion.div>

          <motion.div 
            whileInView={{ opacity: 1, y: 0 }} 
            initial={{ opacity: 0, y: 20 }} 
            transition={{ delay: 0.1 }}
            className="text-center bg-white p-6 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
              <img 
                src={hbuilding}
                alt="Hand building pottery in a Nairobi ceramic studio"
                className="w-full h-full object-cover"
              />
            </div>
            <FaHands className="text-5xl text-ceramic-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-ceramic-800 mb-2">Hand Building</h3>
            <p className="text-ceramic-600">Free-form sculpting with slabs, coils & pinch</p>
          </motion.div>

          <motion.div 
            whileInView={{ opacity: 1, y: 0 }} 
            initial={{ opacity: 0, y: 20 }} 
            transition={{ delay: 0.2 }}
            className="text-center bg-white p-6 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
              <img 
                src={painting}
                alt="Colorful glazed pottery pieces being painted at a Kenyan ceramic studio"
                className="w-full h-full object-cover"
              />
            </div>
            <FaPalette className="text-5xl text-ceramic-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-ceramic-800 mb-2">Painting & Glazing</h3>
            <p className="text-ceramic-600">Imported underglazes and premium glazes</p>
          </motion.div>

          <motion.div 
            whileInView={{ opacity: 1, y: 0 }} 
            initial={{ opacity: 0, y: 20 }} 
            transition={{ delay: 0.3 }}
            className="text-center bg-white p-6 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
              <img 
                src="https://e9jn6jeo54q.exactdn.com/app/uploads/2024/01/20231109-mass-art-fall-2023-4879-scaled.jpeg?strip=all&w=1920"
                alt="Professional kiln and firing setup in a ceramics studio"
                className="w-full h-full object-cover"
              />
            </div>
            <FaFire className="text-5xl text-ceramic-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-ceramic-800 mb-2">Professional Firing</h3>
            <p className="text-ceramic-600">Kiln-fired for beautiful, durable results</p>
          </motion.div>
        </div>

        {/* Special Features */}
        <div className="bg-ceramic-100 rounded-3xl p-10">
          <h3 className="text-3xl font-bold text-ceramic-800 mb-8 text-center">What Makes Us Unique</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
              <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
                <img 
                  src="https://ceramicartsnetwork.org/images/default-source/backgrounds/campbell-colored-clay.jpeg?sfvrsn=c9580249_1"
                  alt="Vibrant colored clay pottery creations"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-xl font-bold text-ceramic-700 mt-6 mb-3">Colored Clay Creations</h4>
              <p className="text-ceramic-600">Mix your own vibrant colored clays (like in Package 7)</p>
            </div>

            <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
              <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
                <img 
                  src={imanistudio}
                  alt="Pottery experience at a Nairobi studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <FaUsers className="text-6xl text-ceramic-600 mx-auto mb-6" />
              <h4 className="text-xl font-bold text-ceramic-700 mb-3">All Levels Welcome</h4>
              <p className="text-ceramic-600">Beginners to hobbyists — everyone belongs</p>
            </div>

            <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
              <div className="relative h-48 mb-6 overflow-hidden rounded-xl">
                <img 
                  src={wheel1}
                  alt="Flexible and creative pottery session in Nairobi"
                  className="w-full h-full object-cover"
                />
              </div>
              <FaClock className="text-6xl text-ceramic-600 mx-auto mb-6" />
              <h4 className="text-xl font-bold text-ceramic-700 mb-3">Flexible Sessions</h4>
              <p className="text-ceramic-600">Unlimited time packages & hobbyist rates</p>
            </div>
          </div>
        </div>

        {/* Closing */}
        <motion.div 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          className="text-center mt-20"
        >
          <p className="text-2xl text-ceramic-700 italic mb-6">
            "Stay Calm and Potter With Imani Ceramic"
          </p>
          <p className="text-lg text-ceramic-600">
            Join our creative community in Nairobi. Your pottery journey starts here.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Studio;