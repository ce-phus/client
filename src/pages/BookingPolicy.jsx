import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FaCalendarAlt, 
    FaClock, 
    FaUsers, 
    FaPercentage, 
    FaExchangeAlt,
    FaTimesCircle,
    FaShieldAlt,
    FaInfoCircle,
    FaCheckCircle,
    FaExclamationTriangle,
    FaMoneyBillWave,
    FaPaintBrush,
    FaFire,
    FaCreditCard,
    FaCog,
    FaHands,
    FaPalette,
    FaIndustry,
    FaWheelchair,
    FaStar,
    FaToggleOn,
    FaToggleOff,
    FaChevronRight
} from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookingRules } from '../actions/bookingActions';

const BookingPolicy = () => {
    const dispatch = useDispatch();
    const { bookingRules, activeBookingRule, rulesLoading, rulesError } = useSelector(state => state.bookings);
    console.log("BookingPolicy - bookingRules:", bookingRules);
    console.log("BookingPolicy - activeBookingRule:", activeBookingRule);
    const [expandedSections, setExpandedSections] = useState({});
    const [selectedRule, setSelectedRule] = useState(null);
    const [showAllRules, setShowAllRules] = useState(false);

    useEffect(() => {
        dispatch(fetchBookingRules());
    }, [dispatch]);

    useEffect(() => {
        if (activeBookingRule) {
            setSelectedRule(activeBookingRule);
        } else if (bookingRules.length > 0) {
            const activeRules = bookingRules.filter(rule => rule.is_active);
            setSelectedRule(activeRules.length > 0 ? activeRules[0] : bookingRules[0]);
        }
    }, [activeBookingRule, bookingRules]);

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const handleRuleSelect = (rule) => {
        setSelectedRule(rule);
    };

    // Format description into structured sections
    const parsePolicyDescription = (description) => {
        if (!description) return [];
        
        const sections = description.split('\n\n');
        return sections.map((section, index) => ({
            id: `section-${index}`,
            content: section.trim()
        }));
    };

    // Package-specific capacity information based on selected rule
    const packageCapacityInfo = [
        {
            id: 'wheel',
            title: 'Wheel Throwing Packages',
            icon: <FaCog className="text-ceramic-700" />,
            packages: ['Package 1', 'Package 2'],
            maxCapacity: selectedRule?.max_wheel_package_group || 8,
            description: 'Limited by 8 throwing wheels',
            color: 'from-ceramic-200 to-ceramic-400'
        },
        {
            id: 'handbuilding',
            title: 'Hand Building Packages',
            icon: <FaHands className="text-ceramic-600" />,
            packages: ['Package 3'],
            maxCapacity: selectedRule?.max_handbuilding_group || 'Unlimited*',
            description: 'No wheel limitations',
            color: 'from-ceramic-100 to-ceramic-300'
        },
        {
            id: 'combo',
            title: 'Combo Packages',
            icon: <FaIndustry className="text-ceramic-800" />,
            packages: ['Package 4', 'Package 7'],
            maxCapacity: selectedRule?.max_combo_group || 8,
            description: 'Includes wheel throwing time',
            color: 'from-ceramic-300 to-ceramic-500'
        },
        {
            id: 'painting',
            title: 'Painting/Glazing',
            icon: <FaPalette className="text-ceramic-700" />,
            packages: ['Package 5'],
            maxCapacity: 'Unlimited*',
            description: 'No space limitations',
            color: 'from-ceramic-200 to-ceramic-400'
        },
        {
            id: 'hobbyist',
            title: 'Hobbyist Package',
            icon: <FaWheelchair className="text-ceramic-800" />,
            packages: ['Package 6'],
            maxCapacity: 'Unlimited*',
            description: 'By appointment only',
            color: 'from-ceramic-100 to-ceramic-300'
        }
    ];

    const policySections = [
        {
            id: 'capacity',
            title: 'Studio Capacity & Limitations',
            icon: <FaUsers className="text-ceramic-700" />,
            description: 'Package-specific group size limits',
            getContent: () => (
                <div className="space-y-4">
                    <div className="bg-ceramic-50 p-4 rounded-lg border border-ceramic-200">
                        <p className="text-ceramic-800 font-medium">
                            <strong>Important:</strong> Our studio has ONLY 8 throwing wheels available.
                            Wheel-related packages are limited to {selectedRule?.max_wheel_package_group || 8} people maximum.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {packageCapacityInfo.map((info) => (
                            <div key={info.id} className="bg-white p-4 rounded-lg border border-ceramic-200 shadow-sm">
                                <div className="flex items-center mb-2">
                                    <div className={`p-2 rounded-lg bg-gradient-to-r ${info.color} text-ceramic-800 mr-3`}>
                                        {info.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-ceramic-800">{info.title}</h4>
                                        <p className="text-xs text-ceramic-600">{info.description}</p>
                                    </div>
                                </div>
                                <div className="mt-3">
                                    <div className="text-2xl font-bold text-ceramic-800 mb-1">
                                        {info.maxCapacity}
                                    </div>
                                    <div className="text-sm text-ceramic-600">
                                        Max Group Size
                                    </div>
                                    <div className="text-xs text-ceramic-500 mt-2">
                                        Packages: {info.packages.join(', ')}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-ceramic-600 mt-4">
                        *"Unlimited" is subject to studio space availability. Please contact us for large groups (10+ people).
                    </p>
                </div>
            )
        },
        {
            id: 'cancellation',
            title: 'Cancellation & No Show Policy',
            icon: <FaTimesCircle className="text-red-500" />,
            description: 'Cancellation terms and deadlines',
            getContent: () => selectedRule && (
                <div className="space-y-3">
                    <div className="bg-gradient-to-r from-ceramic-50 to-ceramic-100 p-4 rounded-lg border border-ceramic-200">
                        <p className="text-ceramic-800 font-medium">
                            <strong>Booking Fee:</strong> {parseFloat(selectedRule.booking_fee_percent) === 100 ? '1000 KES' : '50% of package price'} PER PERSON (Deductible from total bill)
                        </p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-start">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <p className="text-ceramic-700">
                                <strong>No Show or Cancellation within {selectedRule.cancellation_hours} hours:</strong> Booking fee is NON-refundable and non-reusable
                            </p>
                        </div>
                        <div className="flex items-start">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <p className="text-ceramic-700">
                                <strong>Rescheduling on reserved date:</strong> 50% forfeiture of original booking fee. Fresh booking fee must be paid immediately.
                            </p>
                        </div>
                        <div className="flex items-start">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <p className="text-ceramic-700">
                                <strong>Free Cancellation:</strong> More than {selectedRule.cancellation_hours} hours before booking
                            </p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: 'reschedule',
            title: 'Reschedule Policy',
            icon: <FaExchangeAlt className="text-blue-500" />,
            description: 'Rescheduling terms and conditions',
            getContent: () => selectedRule && (
                <div className="space-y-3">
                    <p className="text-ceramic-700">
                        Rescheduling can ONLY be done via our website at least 24 hours in advance.
                    </p>
                    <div className="space-y-2">
                        <div className="flex items-start">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <p className="text-ceramic-700">
                                <strong>Proper Rescheduling:</strong> At least {selectedRule.reschedule_hours} hours in advance - No penalty
                            </p>
                        </div>
                        <div className="flex items-start">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <p className="text-ceramic-700">
                                <strong>Rescheduling on reserved date:</strong> 50% forfeiture of original booking fee. Fresh booking fee must be paid immediately.
                            </p>
                        </div>
                        <div className="flex items-start">
                            <div className="w-2 h-2 bg-ceramic-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <p className="text-ceramic-700">
                                <strong>Reschedule Validity:</strong> Booking fee is ONLY valid for 4 weeks from original reserved session.
                            </p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: 'payment',
            title: 'Payment Structure & Fees',
            icon: <FaCreditCard className="text-ceramic-700" />,
            description: 'How payments work and additional charges',
            getContent: () => (
                <div className="space-y-4">
                    <div className="bg-gradient-to-r from-ceramic-50 to-ceramic-100 p-4 rounded-lg border border-ceramic-200">
                        <h4 className="font-semibold text-ceramic-800 mb-2">Total Bill Formula:</h4>
                        <div className="text-lg font-bold text-ceramic-800 mb-2">
                            Package Fee + Firing Charge (Optional) + Painting/Glazing (Optional)
                        </div>
                        <p className="text-sm text-ceramic-600">
                            Booking fee is deductible from the total bill.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="bg-white p-3 rounded-lg border border-ceramic-200">
                            <div className="flex items-center mb-2">
                                <div className="p-2 bg-ceramic-100 rounded mr-2">
                                    <FaCheckCircle className="text-ceramic-700" />
                                </div>
                                <span className="font-medium text-ceramic-800">Compulsory</span>
                            </div>
                            <p className="text-sm text-ceramic-600">Package Fee</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg border border-ceramic-200">
                            <div className="flex items-center mb-2">
                                <div className="p-2 bg-ceramic-100 rounded mr-2">
                                    <FaFire className="text-ceramic-600" />
                                </div>
                                <span className="font-medium text-ceramic-800">Optional</span>
                            </div>
                            <p className="text-sm text-ceramic-600">Firing Charge</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg border border-ceramic-200">
                            <div className="flex items-center mb-2">
                                <div className="p-2 bg-ceramic-100 rounded mr-2">
                                    <FaPaintBrush className="text-ceramic-600" />
                                </div>
                                <span className="font-medium text-ceramic-800">Optional</span>
                            </div>
                            <p className="text-sm text-ceramic-600">Painting/Glazing</p>
                        </div>
                    </div>
                </div>
            )
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100
            }
        }
    };

    if (rulesLoading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ceramic-500"></div>
            </div>
        );
    }

    if (rulesError) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <FaExclamationTriangle className="text-red-500 text-4xl mx-auto mb-4" />
                <h3 className="text-red-700 font-semibold mb-2">Unable to Load Policies</h3>
                <p className="text-red-600">{rulesError}</p>
            </div>
        );
    }

    if (!selectedRule || bookingRules.length === 0) {
        return (
            <div className="bg-ceramic-50 border border-ceramic-200 rounded-lg p-6 text-center">
                <FaInfoCircle className="text-ceramic-500 text-4xl mx-auto mb-4" />
                <h3 className="text-ceramic-700 font-semibold">No Booking Policies Available</h3>
                <p className="text-ceramic-600">Please check back later or contact support.</p>
            </div>
        );
    }

    const parsedDescription = parsePolicyDescription(selectedRule.description);
    const bookingFeeAmount = parseFloat(selectedRule.booking_fee_percent) === 100 ? '1000 KES' : `${selectedRule.booking_fee_percent}% of package`;

    return (
        <div className="max-w-6xl mx-auto p-4">
            {/* Header */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 text-center"
            >
                <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-ceramic-500 to-ceramic-700 rounded-full mb-4">
                    <FaShieldAlt className="text-white text-3xl" />
                </div>
                <h2 className="text-3xl font-bold text-ceramic-800 mb-2">Booking Policies</h2>
                <p className="text-ceramic-600">Review our terms and policies before booking</p>
                
                {/* Active Rule Badge */}
                <div className="mt-4 inline-flex items-center bg-gradient-to-r from-ceramic-100 to-ceramic-200 text-ceramic-800 px-4 py-2 rounded-full border border-ceramic-300">
                    {selectedRule.is_active ? (
                        <FaCheckCircle className="mr-2 text-ceramic-700" />
                    ) : (
                        <FaInfoCircle className="mr-2 text-ceramic-600" />
                    )}
                    <span className="font-medium">{selectedRule.name}</span>
                    {selectedRule.is_active && (
                        <span className="ml-2 text-xs bg-ceramic-600 text-white px-2 py-1 rounded-full">
                            ACTIVE
                        </span>
                    )}
                </div>
            </motion.div>

            {/* Policy Selection Tabs */}
            {bookingRules.length > 1 && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-ceramic-700">Available Policies</h3>
                        <button
                            onClick={() => setShowAllRules(!showAllRules)}
                            className="flex items-center text-ceramic-600 hover:text-ceramic-800"
                        >
                            {showAllRules ? (
                                <>
                                    <FaToggleOn className="mr-2 text-xl" />
                                    <span className="text-sm">Hide All Policies</span>
                                </>
                            ) : (
                                <>
                                    <FaToggleOff className="mr-2 text-xl" />
                                    <span className="text-sm">Show All Policies</span>
                                </>
                            )}
                        </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(showAllRules ? bookingRules : bookingRules.slice(0, 2)).map((rule) => (
                            <motion.div
                                key={rule.id}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleRuleSelect(rule)}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                                    selectedRule.id === rule.id
                                        ? 'border-ceramic-600 bg-ceramic-50 shadow-md'
                                        : 'border-ceramic-200 bg-white hover:border-ceramic-400'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        {rule.is_active ? (
                                            <div className="p-2 bg-ceramic-100 rounded-lg mr-3">
                                                <FaStar className="text-ceramic-600" />
                                            </div>
                                        ) : (
                                            <div className="p-2 bg-gray-100 rounded-lg mr-3">
                                                <FaInfoCircle className="text-gray-400" />
                                            </div>
                                        )}
                                        <div>
                                            <h4 className="font-semibold text-ceramic-800">{rule.name}</h4>
                                            <div className="flex items-center mt-1">
                                                <div className={`w-2 h-2 rounded-full mr-2 ${
                                                    rule.is_active ? 'bg-ceramic-600' : 'bg-gray-300'
                                                }`}></div>
                                                <span className="text-sm text-ceramic-600">
                                                    {rule.is_active ? 'Active Policy' : 'Example Policy'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    {selectedRule.id === rule.id && (
                                        <FaChevronRight className="text-ceramic-600" />
                                    )}
                                </div>
                                
                                {/* Quick stats */}
                                <div className="mt-3 grid grid-cols-3 gap-2">
                                    <div className="text-center p-2 bg-ceramic-50 rounded">
                                        <div className="text-xs text-ceramic-600">Fee</div>
                                        <div className="font-bold text-sm text-ceramic-800">
                                            {parseFloat(rule.booking_fee_percent) === 100 ? '1000 KES' : '50%'}
                                        </div>
                                    </div>
                                    <div className="text-center p-2 bg-ceramic-50 rounded">
                                        <div className="text-xs text-ceramic-600">Cancel</div>
                                        <div className="font-bold text-sm text-ceramic-800">{rule.cancellation_hours}h</div>
                                    </div>
                                    <div className="text-center p-2 bg-ceramic-50 rounded">
                                        <div className="text-xs text-ceramic-600">Reschedule</div>
                                        <div className="font-bold text-sm text-ceramic-800">{rule.reschedule_hours}h</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    
                    {!showAllRules && bookingRules.length > 2 && (
                        <div className="text-center mt-4">
                            <button
                                onClick={() => setShowAllRules(true)}
                                className="text-ceramic-600 hover:text-ceramic-800 text-sm"
                            >
                                + {bookingRules.length - 2} more policies available
                            </button>
                        </div>
                    )}
                </motion.div>
            )}

            {/* Policy Description */}
            <motion.div 
                variants={itemVariants}
                className="bg-gradient-to-r from-ceramic-50 to-ceramic-100 border border-ceramic-200 rounded-2xl p-6 mb-8 shadow-sm"
            >
                <div className="flex items-center mb-4">
                    <div className="p-2 bg-ceramic-100 rounded-lg mr-3">
                        <FaInfoCircle className="text-ceramic-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-ceramic-800">Policy Details: {selectedRule.name}</h3>
                </div>
                <div className="space-y-4">
                    {parsedDescription.map((section, index) => (
                        <p key={section.id} className="text-ceramic-700 leading-relaxed">
                            {section.content}
                        </p>
                    ))}
                </div>
            </motion.div>

            {/* Quick Facts Grid */}
            <motion.div 
                variants={containerVariants}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            >
                {[
                    { 
                        icon: <FaMoneyBillWave />, 
                        label: 'Booking Fee', 
                        value: bookingFeeAmount,
                        subtitle: 'Per Person',
                        color: 'from-ceramic-100 to-ceramic-300'
                    },
                    { 
                        icon: <FaClock />, 
                        label: 'Free Cancellation', 
                        value: `${selectedRule.cancellation_hours}h`,
                        subtitle: 'Before booking',
                        color: 'from-ceramic-200 to-ceramic-400'
                    },
                    { 
                        icon: <FaExchangeAlt />, 
                        label: 'Reschedule Window', 
                        value: `${selectedRule.reschedule_hours}h`,
                        subtitle: 'In advance',
                        color: 'from-ceramic-100 to-ceramic-300'
                    },
                    { 
                        icon: <FaUsers />, 
                        label: 'Wheel Capacity', 
                        value: selectedRule.max_wheel_package_group || 8,
                        subtitle: 'Max on wheels',
                        color: 'from-ceramic-200 to-ceramic-400'
                    }
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        whileHover={{ scale: 1.03, y: -5 }}
                        className={`bg-gradient-to-br ${item.color} rounded-xl p-5 shadow-lg`}
                    >
                        <div className="text-2xl mb-3 flex justify-center text-ceramic-800">
                            {item.icon}
                        </div>
                        <div className="text-3xl font-bold mb-1 text-center text-ceramic-900">
                            {item.value}
                        </div>
                        <div className="text-sm font-medium text-center mb-1 text-ceramic-800">
                            {item.label}
                        </div>
                        <div className="text-xs text-ceramic-700 text-center">
                            {item.subtitle}
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Studio Capacity Alert */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 bg-gradient-to-r from-ceramic-500 to-ceramic-600 rounded-xl p-4 text-white"
            >
                <div className="flex items-center">
                    <FaExclamationTriangle className="text-2xl mr-3 flex-shrink-0" />
                    <div>
                        <h3 className="font-bold text-lg text-ceramic-800">Studio Capacity Limitation</h3>
                        <p className="text-ceramic-500">
                            We have ONLY 8 throwing wheels. Wheel-related packages (1, 2, 4, 7) are limited to {selectedRule.max_wheel_package_group || 8} people maximum.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Detailed Policy Sections */}
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
            >
                {policySections.map((section) => (
                    <motion.div
                        key={section.id}
                        variants={itemVariants}
                        className="bg-white rounded-xl border border-ceramic-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                    >
                        <button
                            onClick={() => toggleSection(section.id)}
                            className="w-full p-5 flex items-center justify-between hover:bg-ceramic-50 transition-colors duration-200"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-ceramic-100 rounded-lg">
                                    {section.icon}
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold text-ceramic-800 text-lg">
                                        {section.title}
                                    </h3>
                                    <p className="text-sm text-ceramic-600">
                                        {section.description}
                                    </p>
                                </div>
                            </div>
                            <motion.div
                                animate={{ rotate: expandedSections[section.id] ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="text-ceramic-400"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </motion.div>
                        </button>

                        <AnimatePresence>
                            {expandedSections[section.id] && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="border-t border-ceramic-100"
                                >
                                    <div className="p-5 bg-ceramic-50">
                                        {section.getContent()}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </motion.div>

            {/* Policy Comparison (if multiple rules) */}
            {bookingRules.length > 1 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 bg-gradient-to-r from-ceramic-50 to-ceramic-100 border border-ceramic-200 rounded-2xl p-6"
                >
                    <h3 className="text-lg font-semibold text-ceramic-800 mb-4 flex items-center">
                        <FaExclamationTriangle className="text-ceramic-600 mr-2" />
                        Policy Comparison
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-ceramic-300">
                                    <th className="text-left py-3 px-4 text-ceramic-700">Policy</th>
                                    <th className="text-center py-3 px-4 text-ceramic-700">Booking Fee</th>
                                    <th className="text-center py-3 px-4 text-ceramic-700">Cancellation</th>
                                    <th className="text-center py-3 px-4 text-ceramic-700">Reschedule</th>
                                    <th className="text-center py-3 px-4 text-ceramic-700">Wheel Max</th>
                                    <th className="text-center py-3 px-4 text-ceramic-700">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookingRules.map((rule, index) => (
                                    <tr 
                                        key={rule.id} 
                                        className={`border-b border-ceramic-100 hover:bg-ceramic-50 cursor-pointer ${
                                            selectedRule.id === rule.id ? 'bg-ceramic-100' : ''
                                        }`}
                                        onClick={() => handleRuleSelect(rule)}
                                    >
                                        <td className="py-3 px-4">
                                            <div className="flex items-center">
                                                {rule.is_active && (
                                                    <div className="w-2 h-2 bg-ceramic-600 rounded-full mr-2"></div>
                                                )}
                                                <span className={`font-medium ${
                                                    rule.is_active ? 'text-ceramic-800' : 'text-ceramic-700'
                                                }`}>
                                                    {rule.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className={`font-bold ${
                                                parseFloat(rule.booking_fee_percent) === 100 
                                                    ? 'text-ceramic-800' 
                                                    : 'text-ceramic-700'
                                            }`}>
                                                {parseFloat(rule.booking_fee_percent) === 100 ? '1000 KES' : '50%'}
                                            </span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className="text-ceramic-700">{rule.cancellation_hours}h</span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className="text-ceramic-700">{rule.reschedule_hours}h</span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className="text-ceramic-700">{rule.max_wheel_package_group || 8}</span>
                                        </td>
                                        <td className="text-center py-3 px-4">
                                            <span className={`px-2 py-1 rounded-full text-xs ${
                                                rule.is_active 
                                                    ? 'bg-ceramic-100 text-ceramic-800 border border-ceramic-300' 
                                                    : 'bg-gray-100 text-gray-600'
                                            }`}>
                                                {rule.is_active ? 'Active' : 'Example'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}

            {/* Important Disclaimers */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-8 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-6"
            >
                <div className="flex items-start">
                    <div className="p-3 bg-red-100 rounded-lg mr-4">
                        <FaExclamationTriangle className="text-red-600 text-2xl" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-red-800 mb-3">Important Disclaimers</h3>
                        <ul className="space-y-3 text-red-700">
                            <li className="flex items-start">
                                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                <span>We don't refund or redo clients' works if they crack or develop defects during glazing firing</span>
                            </li>
                            <li className="flex items-start">
                                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                <span>Glazing chips are only for reference; actual glaze firing results can differ to some extents</span>
                            </li>
                            <li className="flex items-start">
                                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                <span>Objects being too wide/high may be subject to higher firing charges at management's discretion</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </motion.div>

            {/* Contact & Support */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="p-8 mt-8 bg-gradient-to-r from-[rgb(var(--color-ceramic-600))] to-[rgb(var(--color-ceramic-700))] text-white font-semibold rounded-2xl text-center hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
                <h3 className="text-2xl font-bold mb-3">Need Assistance?</h3>
                <p className="text-ceramic-100 mb-6 max-w-2xl mx-auto">
                    Contact us for any questions about packages, group bookings, or special arrangements.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-3 bg-white text-ceramic-700 font-semibold rounded-lg hover:bg-ceramic-50 transition-all duration-200 transform hover:-translate-y-1">
                        WhatsApp: +254762196696
                    </button>
                    <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-200">
                        Call: 718280980
                    </button>
                </div>
                <div className="mt-4 text-sm text-ceramic-200">
                    JG / FB: Imani_Ceramic | Stay Calm and Potter With Imani Ceramic
                </div>
            </motion.div>
        </div>
    );
};

export default BookingPolicy;