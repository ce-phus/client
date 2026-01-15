import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FaCheckCircle, 
    FaExclamationTriangle, 
    FaTimesCircle, 
    FaUsers, 
    FaClock, 
    FaMoneyBillWave,
    FaShieldAlt,
    FaInfoCircle,
    FaStar,
    FaSync,
    FaSpinner
} from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBookingRules } from '../actions/bookingActions';

const PolicyAcknowledgment = ({ onAccept, onCancel, compact = false, forceReload = false  }) => {
    const dispatch = useDispatch();
    const { bookingRules, activeBookingRule, rulesLoading, rulesError } = useSelector(state => state.bookings);
    console.log("PolicyAcknowledgment - bookingRules:", bookingRules);
    console.log("PolicyAcknowledgment - activeBookingRule:", activeBookingRule);
    console.log("PolicyAcknowledgment - state.bookings:", useSelector(state => state.bookings));
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedRule, setSelectedRule] = useState(activeBookingRule);
    const [rulesExpanded, setRulesExpanded] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const loadRules = async () => {
            if ((!bookingRules || bookingRules.length === 0) && !rulesLoading) {
                setIsLoading(true);
                try {
                    await dispatch(fetchBookingRules());
                } catch (error) {
                    console.error("Failed to load booking rules:", error);
                } finally {
                    setIsLoading(false);
                }
            }
        };
        
        loadRules();
    }, [dispatch, bookingRules, rulesLoading, forceReload]);

    useEffect(() => {
        if (bookingRules && bookingRules.length > 0 && !selectedRule) {
            const ruleToSelect = activeBookingRule || 
                                 bookingRules.find(rule => rule.is_active) || 
                                 bookingRules[0];
            setSelectedRule(ruleToSelect);
        }
    }, [bookingRules, activeBookingRule, selectedRule]);

    // Combined loading state
    const showLoading = isLoading || rulesLoading || (!bookingRules && !rulesError);
    if (showLoading) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 bg-gradient-to-r from-ceramic-50 to-ceramic-100 border border-ceramic-200 rounded-2xl p-8 text-center"
            >
                <div className="flex flex-col items-center justify-center py-8">
                    <FaSpinner className="animate-spin text-4xl text-ceramic-600 mb-4" />
                    <h3 className="text-xl font-bold text-ceramic-800 mb-2">Loading Booking Policies</h3>
                    <p className="text-ceramic-600">Please wait while we fetch the latest terms and conditions...</p>
                </div>
            </motion.div>
        );
    }

    if (rulesError) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8"
            >
                <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
                    <FaExclamationTriangle className="text-red-500 text-3xl mx-auto mb-3" />
                    <h3 className="text-red-700 font-semibold text-lg mb-2">Failed to Load Policies</h3>
                    <p className="text-red-600 mb-4">{rulesError}</p>
                    <button
                        onClick={() => dispatch(fetchBookingRules())}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2 mx-auto"
                    >
                        <FaSync /> Try Again
                    </button>
                </div>
            </motion.div>
        );
    }

    if (!bookingRules || bookingRules.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8"
            >
                <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 text-center">
                    <FaExclamationTriangle className="text-yellow-500 text-3xl mx-auto mb-3" />
                    <h3 className="text-yellow-700 font-semibold text-lg mb-2">No Booking Policies Available</h3>
                    <p className="text-yellow-600 mb-4">Please contact support or try again later.</p>
                    <button
                        onClick={() => dispatch(fetchBookingRules())}
                        className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition flex items-center gap-2 mx-auto"
                    >
                        <FaSync /> Retry
                    </button>
                </div>
            </motion.div>
        );
    }

    const displayRule = selectedRule || bookingRules[0];
    const bookingFeeAmount = parseFloat(displayRule.booking_fee_percent) === 100 ? '1000 KES' : `${displayRule.booking_fee_percent}%`;

    // Compact version for modals
    if (compact) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4"
            >
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
                    <div className="flex items-start">
                        <div className="p-2 bg-amber-100 rounded-lg mr-3">
                            <FaShieldAlt className="text-amber-600" />
                        </div>
                        <div className="flex-1">
                            {/* Multiple Rules Selection */}
                            {bookingRules.length > 1 && (
                                <div className="mb-3">
                                    <button
                                        onClick={() => setRulesExpanded(!rulesExpanded)}
                                        className="flex items-center justify-between w-full text-left"
                                    >
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold text-amber-800 text-sm">
                                                    {displayRule.is_active && (
                                                        <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded text-xs mr-1">
                                                            Active
                                                        </span>
                                                    )}
                                                    {displayRule.name}
                                                </span>
                                            </div>
                                            <p className="text-xs text-amber-600 mt-1">
                                                Click to view all available policies
                                            </p>
                                        </div>
                                        <span className="text-amber-500 text-sm">
                                            {rulesExpanded ? '▲' : '▼'}
                                        </span>
                                    </button>

                                    <AnimatePresence>
                                        {rulesExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mt-2 border-t border-amber-200 pt-2"
                                            >
                                                <div className="space-y-2">
                                                    {bookingRules.map((rule) => (
                                                        <div
                                                            key={rule.id}
                                                            onClick={() => {
                                                                setSelectedRule(rule);
                                                                setRulesExpanded(false);
                                                            }}
                                                            className={`p-2 rounded-lg cursor-pointer transition ${
                                                                selectedRule?.id === rule.id
                                                                    ? 'bg-amber-100 border border-amber-300'
                                                                    : 'bg-white hover:bg-amber-50'
                                                            }`}
                                                        >
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center">
                                                                    {rule.is_active ? (
                                                                        <FaStar className="text-amber-500 text-xs mr-2" />
                                                                    ) : (
                                                                        <FaInfoCircle className="text-gray-400 text-xs mr-2" />
                                                                    )}
                                                                    <span className={`text-xs font-medium ${
                                                                        selectedRule?.id === rule.id
                                                                            ? 'text-amber-800'
                                                                            : 'text-gray-700'
                                                                    }`}>
                                                                        {rule.name}
                                                                    </span>
                                                                </div>
                                                                <div className="flex items-center gap-1">
                                                                    <span className="text-xs text-gray-500">
                                                                        {parseFloat(rule.booking_fee_percent) === 100 ? '1000 KES' : '50%'}
                                                                    </span>
                                                                    {selectedRule?.id === rule.id && (
                                                                        <FaCheckCircle className="text-green-500 text-xs" />
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}

                            <h4 className="font-bold text-amber-800 text-sm mb-2">
                                Important: Booking Policy Check
                            </h4>
                            <p className="text-amber-700 text-xs mb-3 leading-relaxed">
                                By proceeding, you acknowledge and agree to our booking terms under the selected policy.
                            </p>
                            
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="text-xs text-amber-600 hover:text-amber-800 font-medium mb-3"
                            >
                                {isExpanded ? 'Hide details' : 'View policy details'}
                            </button>

                            <AnimatePresence>
                                {isExpanded && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="space-y-2 text-xs text-amber-700">
                                            <div className="flex items-start">
                                                <div className="w-1 h-1 bg-amber-500 rounded-full mt-1 mr-2 flex-shrink-0"></div>
                                                <span>Booking fee: {bookingFeeAmount} per person (deductible)</span>
                                            </div>
                                            <div className="flex items-start">
                                                <div className="w-1 h-1 bg-amber-500 rounded-full mt-1 mr-2 flex-shrink-0"></div>
                                                <span>Free cancellation: {displayRule.cancellation_hours}h before session</span>
                                            </div>
                                            <div className="flex items-start">
                                                <div className="w-1 h-1 bg-amber-500 rounded-full mt-1 mr-2 flex-shrink-0"></div>
                                                <span>Reschedule: At least {displayRule.reschedule_hours}h in advance via website</span>
                                            </div>
                                            <div className="flex items-start">
                                                <div className="w-1 h-1 bg-amber-500 rounded-full mt-1 mr-2 flex-shrink-0"></div>
                                                <span>No show/cancellation within 24h = fee non-refundable</span>
                                            </div>
                                            {displayRule.max_wheel_package_group && (
                                                <div className="flex items-start">
                                                    <div className="w-1 h-1 bg-amber-500 rounded-full mt-1 mr-2 flex-shrink-0"></div>
                                                    <span>Wheel packages: Max {displayRule.max_wheel_package_group} people</span>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex gap-2 mt-4">
                                <button
                                    onClick={onCancel}
                                    className="px-3 py-1.5 border border-gray-300 text-gray-700 text-xs rounded-lg hover:bg-gray-50 flex-1"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => onAccept(displayRule)} // Pass selected rule
                                    className="px-3 py-1.5 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 flex-1 flex items-center justify-center gap-1"
                                >
                                    <FaCheckCircle className="text-xs" />
                                    Accept & Continue
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    // Full version for main booking page
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
        >
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                        <div className="p-3 bg-blue-100 rounded-xl mr-4">
                            <FaShieldAlt className="text-blue-600 text-2xl" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-blue-800 mb-1">
                                Booking Policy Check
                            </h3>
                            <p className="text-blue-600">
                                Select and acknowledge a booking policy before proceeding
                            </p>
                        </div>
                    </div>
                    {displayRule.is_active && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                            <FaStar className="inline mr-1" /> Active Policy
                        </span>
                    )}
                </div>

                {/* Multiple Policy Selection */}
                {bookingRules.length > 1 && (
                    <div className="mb-6">
                        <h4 className="font-semibold text-blue-700 mb-3">Available Policies</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {bookingRules.map((rule) => (
                                <div
                                    key={rule.id}
                                    onClick={() => setSelectedRule(rule)}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                        selectedRule?.id === rule.id
                                            ? 'border-blue-500 bg-blue-50 shadow-md'
                                            : 'border-gray-200 hover:border-blue-300'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center">
                                            {rule.is_active ? (
                                                <FaStar className="text-yellow-500 mr-2" />
                                            ) : (
                                                <FaInfoCircle className="text-gray-400 mr-2" />
                                            )}
                                            <h4 className="font-semibold text-gray-800">{rule.name}</h4>
                                        </div>
                                        {selectedRule?.id === rule.id && (
                                            <FaCheckCircle className="text-blue-500" />
                                        )}
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 text-sm">
                                        <div className="text-center">
                                            <div className="font-bold text-gray-800">
                                                {parseFloat(rule.booking_fee_percent) === 100 ? '1000 KES' : '50%'}
                                            </div>
                                            <div className="text-xs text-gray-600">Fee</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="font-bold text-gray-800">{rule.cancellation_hours}h</div>
                                            <div className="text-xs text-gray-600">Cancel</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="font-bold text-gray-800">{rule.reschedule_hours}h</div>
                                            <div className="text-xs text-gray-600">Reschedule</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Selected Policy Summary */}
                <div className="bg-white rounded-xl border border-blue-200 p-5 mb-6">
                    <h4 className="font-bold text-blue-800 mb-4">
                        Selected Policy: {displayRule.name}
                    </h4>
                    
                    {/* Policy Summary Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        {[
                            {
                                icon: <FaMoneyBillWave className="text-green-500 text-lg" />,
                                title: 'Booking Fee',
                                value: bookingFeeAmount,
                                subtitle: 'Per person (deductible)'
                            },
                            {
                                icon: <FaTimesCircle className="text-red-500 text-lg" />,
                                title: 'Cancellation',
                                value: `${displayRule.cancellation_hours}h`,
                                subtitle: 'Free before booking'
                            },
                            {
                                icon: <FaClock className="text-blue-500 text-lg" />,
                                title: 'Reschedule',
                                value: `${displayRule.reschedule_hours}h`,
                                subtitle: 'In advance required'
                            },
                            {
                                icon: <FaUsers className="text-indigo-500 text-lg" />,
                                title: 'Wheel Capacity',
                                value: `${displayRule.max_wheel_package_group || 8}`,
                                subtitle: 'Max for wheel packages'
                            }
                        ].map((item, index) => (
                            <div key={index} className="bg-gray-50 p-3 rounded-lg">
                                <div className="flex items-center mb-2">
                                    {item.icon}
                                    <span className="font-semibold text-gray-800 ml-2 text-sm">{item.title}</span>
                                </div>
                                <div className="text-xl font-bold text-gray-900 mb-1">{item.value}</div>
                                <div className="text-xs text-gray-600">{item.subtitle}</div>
                            </div>
                        ))}
                    </div>

                    {/* Additional Capacity Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gradient-to-r from-amber-50 to-amber-100 p-3 rounded-lg border border-amber-200">
                            <div className="text-sm font-semibold text-amber-800 mb-1">Hand Building Packages</div>
                            <div className="text-lg font-bold text-amber-900">
                                {displayRule.max_handbuilding_group || 'Unlimited*'}
                            </div>
                            <div className="text-xs text-amber-700">Max group size</div>
                        </div>
                        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-3 rounded-lg border border-purple-200">
                            <div className="text-sm font-semibold text-purple-800 mb-1">Combo Packages</div>
                            <div className="text-lg font-bold text-purple-900">
                                {displayRule.max_combo_group || 8}
                            </div>
                            <div className="text-xs text-purple-700">Max group size</div>
                        </div>
                    </div>
                </div>

                {/* Important Points */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                    <h4 className="font-semibold text-amber-800 mb-3">Key Points to Acknowledge:</h4>
                    <ul className="space-y-2 text-amber-700">
                        <li className="flex items-start">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Booking fee is non-refundable if you cancel within 24 hours of your session</span>
                        </li>
                        <li className="flex items-start">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Rescheduling must be done at least {displayRule.reschedule_hours} hours in advance via our website</span>
                        </li>
                        <li className="flex items-start">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Wheel throwing packages are limited to {displayRule.max_wheel_package_group || 8} people maximum</span>
                        </li>
                        <li className="flex items-start">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Final bill includes package fee + optional firing/glazing charges paid on site</span>
                        </li>
                    </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-end">
                    <button
                        onClick={onCancel}
                        className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        Cancel Booking
                    </button>
                    <button
                        onClick={() => onAccept(displayRule)} // Pass selected rule
                        className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
                    >
                        <FaCheckCircle className="text-lg" />
                        I Understand & Agree to These Terms
                    </button>
                </div>

                <div className="text-center text-sm text-gray-500 mt-6">
                    By proceeding, you acknowledge that you have read and agreed to all terms of the selected policy
                </div>
            </div>
        </motion.div>
    );
};

export default PolicyAcknowledgment;