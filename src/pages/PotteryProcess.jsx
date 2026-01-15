import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaMountain,
    FaSpinner,
    FaCut,
    FaSun,
    FaFire,
    FaPaintBrush,
    FaThermometerHalf,
    FaBoxOpen,
    FaPhone,
    FaCalendarAlt,
    FaClock,
    FaExclamationTriangle,
    FaArrowRight,
    FaCheckCircle,
    FaInfoCircle,
    FaHands,
    FaCogs,
    FaPalette,
    FaShieldAlt,
    FaTruckLoading,
    FaArrowDown
} from 'react-icons/fa';
// import { potteryProcess } from '../constants';

const PotteryProcess = () => {
    const [activeStage, setActiveStage] = useState(null);
    const [expandedInfo, setExpandedInfo] = useState(null);

    // constants/potteryProcess.js (or wherever you keep it)
    const potteryProcess = [
        {
            id: 1,
            title: "Stage 1: Making",
            description: "Clients make their clay works and leave the works with us for drying",
            icon: <FaHands className="text-ceramic-600" />,
            color: "from-ceramic-100 to-ceramic-200",
            borderColor: "border-ceramic-300",
            duration: "During your session",
            details: "This is your hands-on creative time! Shape, mold, and form your clay into beautiful pieces.",
            tips: "Take your time and don't rush. Clay can be reworked if you're not happy with the initial shape.",
            imageUrl: "https://images.pexels.com/photos/34461165/pexels-photo-34461165/free-photo-of-close-up-of-hands-shaping-clay-on-pottery-wheel.jpeg" // beautiful hands-on-wheel shot
        },
        {
            id: 2,
            title: "Stage 2: Trimming",
            description: "We trim the works' bottoms to make them presentable and neat",
            icon: <FaCut className="text-blue-500" />,
            color: "from-blue-100 to-blue-200",
            borderColor: "border-blue-300",
            duration: "1-2 days after making",
            details: "Our artisans carefully trim the bottoms of your pieces to create clean, professional finishes.",
            tips: "This stage requires precision to ensure your piece sits flat and looks professional.",
            imageUrl: "https://ceramicartsnetwork.org/images/default-source/uploadedimages/wp-content/uploads/s3/2012/07/24130116/phethean331.png?sfvrsn=d25c26c4_0" // classic trimming example
        },
        {
            id: 3,
            title: "Stage 3: Drying",
            description: "Works need to be dried in room temperature before firing",
            icon: <FaSun className="text-yellow-500" />,
            color: "from-yellow-100 to-yellow-200",
            borderColor: "border-yellow-300",
            duration: "1-2 weeks depending on weather",
            details: "Pieces dry naturally at room temperature. This slow process prevents cracking from rapid moisture loss.",
            tips: "Dry weather speeds up this process, while humidity slows it down. Patience is key!",
            imageUrl: "https://s3-us-west-2.amazonaws.com/reference/images/pictures/bynhunevik.jpg" // wet pieces drying on shelves
        },
        {
            id: 4,
            title: "Stage 4: Bisque Firing",
            description: "First firing for 9 hours to make clay works hard enough for painting",
            icon: <FaFire className="text-red-500" />,
            color: "from-red-100 to-red-200",
            borderColor: "border-red-300",
            duration: "1-2 days (including firing and cooling)",
            details: "Pieces are fired to approximately 1000°C, transforming clay into porous bisqueware.",
            subnote: "We call clients for collection if they don't choose painting/glazing",
            tips: "This firing removes all remaining moisture and hardens the clay permanently.",
            imageUrl: "https://thepotterywheel.com/wp-content/uploads/2021/01/firing-greenware-to-bisque.jpg" // kiln loaded for bisque
        },
        {
            id: 5,
            title: "Stage 5: Painting/Glazing",
            description: "Clients return for painting or we apply based on instructions",
            icon: <FaPaintBrush className="text-purple-500" />,
            color: "from-purple-100 to-purple-200",
            borderColor: "border-purple-300",
            duration: "Varies by design complexity",
            details: "Apply ceramic colors and glazes. We apply transparent glaze over painting to seal colors.",
            tips: "Thicker glaze applications create richer colors but may run. Our artists guide you on best practices.",
            imageUrl: "https://www.purpleglazestudio.com/images/purple_glaze_studio_take_and_make_projects_hero_1500px.jpg?crc=4276381531" // colorful glazing in action
        },
        {
            id: 6,
            title: "Stage 6: Glaze Firing",
            description: "Second firing for 12 hours to cure the works into stoneware",
            icon: <FaThermometerHalf className="text-orange-500" />,
            color: "from-orange-100 to-orange-200",
            borderColor: "border-orange-300",
            duration: "2 days (including firing and cooling)",
            details: "Final firing at 1200-1300°C melts the glaze into a glass-like surface.",
            subnote: "Clay transforms into ceramics (stoneware) after this stage",
            tips: "This is where the magic happens - glazes melt and colors become vibrant!",
            imageUrl: "https://thejadeleaf.com/cdn/shop/articles/IMG_5625_c31977ba-867a-4413-9793-cc39ab9467fa_2048x.jpg?v=1528294574" // glowing kiln during glaze fire
        },
        {
            id: 7,
            title: "Stage 7: Final Trimming",
            description: "Trim bottoms again after firing to make works neat",
            icon: <FaCogs className="text-indigo-500" />,
            color: "from-indigo-100 to-indigo-200",
            borderColor: "border-indigo-300",
            duration: "1-2 days after glaze firing",
            details: "Remove any glaze drips and smooth bottoms for perfect presentation.",
            tips: "This final touch ensures your pieces are gallery-quality.",
            imageUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHxsx-q_iLoH9Cer4vFVdMleFCy4HC-xG13y1g9_0BHA7UVochePXKs1tfhBIE56rGbIsQu82A5HFcMaBr-CuLXoW5ezE13uLs59QNz_kYQv8GsjCcuK_AVCpFcMYE1TgmR8yN4e2r53s/s1600/IMG_0648.JPG" // post-fire trimming
        },
        {
            id: 8,
            title: "Stage 8: Packaging",
            description: "Careful packaging to protect your ceramics",
            icon: <FaBoxOpen className="text-green-500" />,
            color: "from-green-100 to-green-200",
            borderColor: "border-green-300",
            duration: "Immediate after final trimming",
            details: "Each piece is individually wrapped in bubble wrap and placed in secure boxes.",
            tips: "We use eco-friendly packaging materials whenever possible.",
            imageUrl: "https://www.thesprucecrafts.com/thmb/ORWqMZ--qo3UYlPyHktkZtTBYe0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/packing-pottery-for-mailing-and-shipping-2746259-hero-6ae0e31645864b6fbcce41cfdad86ef1.jpg" // professional pottery packaging
        },
        {
            id: 9,
            title: "Stage 9: Collection",
            description: "We call/text clients for collection",
            icon: <FaTruckLoading className="text-teal-500" />,
            color: "from-teal-100 to-teal-200",
            borderColor: "border-teal-300",
            duration: "Within 1 week of completion",
            details: "We notify you as soon as your pieces are ready for pickup.",
            tips: "Bring your receipt and ID for collection. We hold pieces for 30 days.",
            imageUrl: "https://www.thesprucecrafts.com/thmb/ORWqMZ--qo3UYlPyHktkZtTBYe0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/packing-pottery-for-mailing-and-shipping-2746259-hero-6ae0e31645864b6fbcce41cfdad86ef1.jpg" // ready for collection (same strong packaging visual)
        }
    ];

    const timelineVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5
            }
        })
    };

    const handleStageClick = (stageId) => {
        setActiveStage(stageId);
        setExpandedInfo(stageId);
    };

    const toggleExpandedInfo = (stageId) => {
        setExpandedInfo(expandedInfo === stageId ? null : stageId);
    };

    return (
        <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-ceramic-500 to-ceramic-600 rounded-full mb-6">
                        <FaMountain className="text-white text-4xl" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        The Pottery Journey
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        From clay to ceramic masterpiece: Follow your creation through our 9-stage process
                    </p>
                    
                    {/* Timeline Summary */}
                    <div className="mt-8 inline-flex items-center gap-4 px-6 py-3 bg-gray-50 rounded-full shadow-sm border border-gray-200">
                        <div className="flex items-center gap-2">
                            <FaCalendarAlt className="text-ceramic-600" />
                            <span className="font-semibold text-gray-700">3-4 Weeks Total</span>
                        </div>
                        <div className="h-4 w-px bg-gray-300"></div>
                        <div className="flex items-center gap-2">
                            <FaFire className="text-red-500" />
                            <span className="font-semibold text-gray-700">2 Firing Sessions</span>
                        </div>
                        <div className="h-4 w-px bg-gray-300"></div>
                        <div className="flex items-center gap-2">
                            <FaPaintBrush className="text-purple-500" />
                            <span className="font-semibold text-gray-700">Personal Touch</span>
                        </div>
                    </div>
                </motion.div>

                {/* Important Notice */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-12"
                >
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
                        <div className="flex items-start">
                            <div className="p-3 bg-amber-100 rounded-lg mr-4">
                                <FaExclamationTriangle className="text-amber-600 text-2xl" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-amber-800 mb-2">Important Information</h3>
                                <p className="text-amber-700 mb-3">
                                    The whole process can take 3 weeks up to 1 month depending on weather and our workload.
                                    Works may crack during firings due to ceramic's natural properties, which is beyond our control.
                                </p>
                                <div className="flex items-center gap-4 text-amber-800">
                                    <div className="flex items-center">
                                        <FaClock className="mr-2" />
                                        <span className="font-medium">Timeline: 3-4 weeks</span>
                                    </div>
                                    <div className="flex items-center">
                                        <FaShieldAlt className="mr-2" />
                                        <span className="font-medium">Natural process risks</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Main Timeline - FIXED VERSION */}
                <div className="relative py-8">
                    {/* Timeline Line - FIXED POSITIONING */}
                    <div className="absolute left-0 right-0 mx-auto w-full max-w-4xl">
                        {/* Central vertical line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300 hidden md:block">
                            {/* Connecting dots along the line */}
                            {potteryProcess.map((stage, index) => (
                                <div
                                    key={`dot-${stage.id}`}
                                    className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-gray-400 z-10"
                                    style={{ top: `${(index * 100) / (potteryProcess.length - 1)}%` }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Process Stages */}
                    <div className="space-y-8">
                        {potteryProcess.map((stage, index) => (
                            <motion.div
                                key={stage.id}
                                custom={index}
                                variants={timelineVariants}
                                initial="hidden"
                                animate="visible"
                                className="relative"
                            >
                                <div className="flex flex-col md:flex-row items-center md:items-start justify-center">
                                    {/* Left side content for even stages, right side for odd */}
                                    <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:order-2'}`}>
                                        {/* Empty div for spacing on mobile */}
                                        <div className="h-8 md:h-auto"></div>
                                    </div>

                                    {/* Timeline center dot for mobile */}
                                    <div className="absolute left-1/2 transform -translate-x-1/2 md:hidden">
                                        <div className="w-8 h-8 flex items-center justify-center">
                                            <div 
                                                className={`w-4 h-4 rounded-full border-2 ${
                                                    activeStage === stage.id 
                                                        ? 'bg-ceramic-500 border-ceramic-600' 
                                                        : 'bg-white border-gray-400'
                                                }`}
                                            />
                                        </div>
                                        {/* Mobile connecting lines */}
                                        {index < potteryProcess.length - 1 && (
                                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gray-300"></div>
                                        )}
                                    </div>

                                    {/* Stage Card */}
                                    <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pl-12 md:order-2' : 'md:pr-12'}`}>
                                        <motion.div
                                            whileHover={{ y: -5 }}
                                            className={`bg-white rounded-xl shadow-md border ${stage.borderColor} overflow-hidden cursor-pointer transition-all duration-300`}
                                            onClick={() => handleStageClick(stage.id)}
                                        >
                                            {/* Card Header */}
                                            <div className={`p-5 bg-gradient-to-r ${stage.color}`}>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center">
                                                        <div className="p-2 bg-white/30 rounded-lg mr-3">
                                                            {stage.icon}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-xs font-bold text-gray-700 bg-white/80 px-2 py-0.5 rounded">
                                                                    Stage {stage.id}
                                                                </span>
                                                                <span className="text-xs text-gray-600">
                                                                    {stage.duration}
                                                                </span>
                                                            </div>
                                                            <h3 className="text-lg font-bold text-gray-800 mt-1">
                                                                {stage.title}
                                                            </h3>
                                                        </div>
                                                    </div>
                                                    {activeStage === stage.id && (
                                                        <FaCheckCircle className="text-ceramic-600" />
                                                    )}
                                                </div>
                                            </div>

                                            {/* Card Body */}
                                            {/* Card Body */}
<div className="p-5">
  <p className="text-gray-700 mb-4">{stage.description}</p>

  {/* Stage Image - Added visual centerpiece */}
  {stage.imageUrl && (
    <div className="mb-5 rounded-lg overflow-hidden shadow-md border border-gray-200">
      <img
        src={stage.imageUrl}
        alt={`${stage.title} - pottery process stage`}
        className="w-full h-48 md:h-64 object-cover transition-transform duration-500 hover:scale-105"
        loading="lazy"
      />
    </div>
  )}

  {stage.subnote && (
    <div className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-lg">
      <p className="text-sm text-blue-700 flex items-start">
        <FaInfoCircle className="text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
        {stage.subnote}
      </p>
    </div>
  )}

  {/* Expandable Details */}
  <AnimatePresence>
    {expandedInfo === stage.id && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="mt-4 pt-4 border-t border-gray-100"
      >
        <h4 className="font-semibold text-gray-800 mb-2">Details</h4>
        <p className="text-gray-600 mb-4">{stage.details}</p>

        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
          <h5 className="font-medium text-gray-700 mb-1 flex items-center">
            <FaInfoCircle className="text-ceramic-600 mr-2" />
            Pro Tip
          </h5>
          <p className="text-sm text-gray-600">{stage.tips}</p>
        </div>
      </motion.div>
    )}
  </AnimatePresence>

  {/* Expand/Collapse Button */}
  <button
    onClick={(e) => {
      e.stopPropagation();
      toggleExpandedInfo(stage.id);
    }}
    className="mt-4 text-ceramic-600 hover:text-ceramic-700 font-medium text-sm flex items-center"
  >
    {expandedInfo === stage.id ? 'Show Less' : 'Learn More'}
    <motion.span
      animate={{ rotate: expandedInfo === stage.id ? 90 : 0 }}
      className="ml-1"
    >
      <FaArrowRight />
    </motion.span>
  </button>
</div>
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Process Flow Visualization */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16"
                >
                    <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Process Flow Overview</h3>
                        <div className="overflow-x-auto">
                            <div className="flex items-center justify-center min-w-max space-x-2 md:space-x-4 px-4">
                                {potteryProcess.map((stage, index) => (
                                    <React.Fragment key={stage.id}>
                                        <div className="text-center flex flex-col items-center">
                                            <div className={`w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r ${stage.color} rounded-full flex items-center justify-center mb-2 border ${stage.borderColor}`}>
                                                {stage.icon}
                                            </div>
                                            <div className="text-xs font-medium text-gray-700 max-w-16 text-center">
                                                {stage.title.split(':')[0]}
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1">{index + 1}</div>
                                        </div>
                                        {index < potteryProcess.length - 1 && (
                                            <div className="w-6 md:w-8 h-0.5 bg-gray-300 relative">
                                                <div className="absolute -right-1 top-1/2 transform -translate-y-1/2">
                                                    <FaArrowRight className="text-gray-400" />
                                                </div>
                                            </div>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                        <p className="text-center text-gray-600 mt-6 text-sm">
                            Follow the arrow to see how your pottery transforms through each stage
                        </p>
                    </div>
                </motion.div>

                {/* Contact Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-16"
                >
                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-8 text-center">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">Need to Check Your Work Status?</h3>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                            Haven't heard from us in over 4 weeks? Give us a call!
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                            {[
                                { number: "+254 111 265 353", label: "Primary Line" },
                                { number: "+254 713 407 034", label: "Support Line" },
                                { number: "+254 762 196 696", label: "WhatsApp" }
                            ].map((contact, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <div className="flex items-center justify-center gap-3">
                                        <div className="p-2 bg-ceramic-50 rounded-lg">
                                            <FaPhone className="text-ceramic-600" />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-lg font-bold text-gray-800">{contact.number}</div>
                                            <div className="text-sm text-gray-500">{contact.label}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        
                        <div className="mt-6 text-sm text-gray-500">
                            <p>Business Hours: 8:00 AM - 6:00 PM Daily</p>
                            <p className="mt-1">Response Time: Within 24 hours</p>
                        </div>
                    </div>
                </motion.div>

                {/* Key Takeaways */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-amber-50 rounded-lg mr-4">
                                <FaClock className="text-amber-600 text-xl" />
                            </div>
                            <h4 className="font-bold text-gray-800">Patience Required</h4>
                        </div>
                        <p className="text-gray-600">
                            Each stage has its own timeline. Drying and firing cannot be rushed for quality results.
                        </p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-red-50 rounded-lg mr-4">
                                <FaFire className="text-red-600 text-xl" />
                            </div>
                            <h4 className="font-bold text-gray-800">Natural Process</h4>
                        </div>
                        <p className="text-gray-600">
                            Clay and fire have minds of their own. Minor variations and occasional cracks are part of the ceramic journey.
                        </p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-green-50 rounded-lg mr-4">
                                <FaShieldAlt className="text-green-600 text-xl" />
                            </div>
                            <h4 className="font-bold text-gray-800">Quality Guaranteed</h4>
                        </div>
                        <p className="text-gray-600">
                            We handle each piece with care through all 9 stages to deliver beautiful, lasting ceramics.
                        </p>
                    </div>
                </motion.div>

                {/* Mobile Timeline Indicator */}
                <div className="md:hidden mt-8 text-center">
                    <div className="inline-flex items-center gap-2 text-gray-600">
                        <FaArrowDown className="animate-bounce" />
                        <span className="text-sm">Scroll down to see all stages</span>
                        <FaArrowDown className="animate-bounce" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PotteryProcess;