import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaTimes,
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaSpinner,
  FaExclamationTriangle,
  FaCheckCircle,
  FaWheelchair,
  FaHands,
  FaPalette
} from 'react-icons/fa';
import { TbRotateDot } from "react-icons/tb";
import { toast } from 'react-hot-toast';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { useDispatch, useSelector } from 'react-redux';
import { createBooking } from '../actions/bookingActions';
import { checkPackageAvailability, clearAvailabilityData } from '../actions/packageActions';
import { filterAvailableSlots } from '../utils/slot';
import PolicyAcknowledgment from './PolicyAcknowledgment';

const QuickBookingModal = ({ isOpen, onClose, package: pkg }) => {
  const dispatch = useDispatch();
  const { availability, loading: availabilityLoading } = useSelector(state => state.packages);

  const [step, setStep] = useState(0);
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [bookingData, setBookingData] = useState({
    package: pkg?.id || null,
    number_of_people: 1,
    booked_date: '',
    session_start: '',
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    special_requests: '',
    payment_reference: '',
    booking_rule: null,
  });

  // Detect Imani Academy Package
  const isAcademy = pkg?.name === "Imani Academy Package" || pkg?.id === 10;

  // Clear availability when modal closes
  useEffect(() => {
    return () => {
      dispatch(clearAvailabilityData());
    };
  }, [dispatch]);

  // Fetch availability
  useEffect(() => {
    if (selectedDate && pkg && step === 2) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      dispatch(checkPackageAvailability(pkg.id, dateStr, bookingData.number_of_people));
    }
  }, [selectedDate, bookingData.number_of_people, pkg, step, dispatch]);

  const availableSlots = availability?.available_slots || [];

  const handlePolicyAccept = (acceptedRule) => {
    setSelectedPolicy(acceptedRule);
    setPolicyAccepted(true);
    setBookingData(prev => ({ ...prev, booking_rule: acceptedRule?.id || null }));
    setStep(1);
    toast.success('Policy accepted! You can now continue booking.');
  };

  const handlePolicyCancel = () => {
    toast.error('You must accept the policy to proceed with booking.');
    onClose();
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    const dateStr = date.toISOString().split('T')[0];
    setBookingData(prev => ({ ...prev, booked_date: dateStr }));
    setSelectedTime('');
  };

  const handleTimeSelect = (slot) => {
    setSelectedTime(slot.start_time);
    setBookingData(prev => ({
      ...prev,
      session_start: slot.start_time,
      session_end: slot.end_time
    }));
  };

  const handlePeopleChange = (delta) => {
    const current = bookingData.number_of_people;

    let maxAllowed;
    if (isAcademy) {
      maxAllowed = 4; // Academy quality limit
    } else if (pkg?.requires_wheel) {
      maxAllowed = pkg.max_participants || 8;
    } else {
      maxAllowed = 20; // Soft limit for non-wheel
    }

    let newCount = current + delta;

    if (delta > 0 && newCount > maxAllowed) {
      if (isAcademy) {
        toast.custom(
          (t) => (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="max-w-md p-6 bg-white rounded-2xl shadow-2xl border border-purple-300 text-center"
            >
              <h3 className="text-xl font-bold text-purple-800 mb-3">
                Academy Group Limit Reached
              </h3>
              <p className="text-gray-700 mb-4">
                The Imani Academy Package is designed for a maximum of 4 people per group to ensure personalized instruction and the best learning experience.
              </p>
              <p className="text-gray-600 mb-6">
                For larger groups (5+ people), please book multiple separate sessions or contact us directly.
              </p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => toast.dismiss(t.id)} className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                  Understood
                </button>
              </div>
            </motion.div>
          ),
          { duration: 10000, position: "top-center" }
        );
      } else if (pkg?.requires_wheel) {
        // Your existing wheel limit toast
        toast.custom(/* ... your wheel limit toast code here ... */);
      } else {
        // Your large group warning
        toast.custom(/* ... your large group notice toast ... */);
      }

      newCount = maxAllowed;
    }

    newCount = Math.max(1, newCount);
    setBookingData(prev => ({ ...prev, number_of_people: newCount }));
    setSelectedTime('');
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return 'N/A';
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes.padStart(2, '0')} ${ampm}`;
  };

  const validateStep1 = () => {
    if (!bookingData.customer_name.trim()) {
      toast.error('Please enter your name');
      return false;
    }
    if (!bookingData.customer_phone.trim()) {
      toast.error('Please enter your phone number');
      return false;
    }
    if (!/^\+254\d{9}$/.test(bookingData.customer_phone.trim())) {
      toast.error('Phone should be in +254 format (e.g., +254712345678)');
      return false;
    }
    if (!bookingData.customer_email.trim()) {
      toast.error('Please enter your email');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.customer_email)) {
      toast.error('Invalid email format');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateStep1()) return;
    if (!bookingData.booked_date || !bookingData.session_start) {
      toast.error('Please select date and time');
      return;
    }

    setIsSubmitting(true);
    try {
      const amountPerPerson = isAcademy ? 60000 : pkg.price;
      const totalAmount = amountPerPerson * bookingData.number_of_people;

      const payload = {
        ...bookingData,
        payment_reference: 'QUICK-' + Date.now(),
        payment_status: 'pending',
        // Full upfront for Academy - no separate deposit
        booking_fee_paid: totalAmount,
        package_amount: totalAmount,
        total_amount: totalAmount,
        // Academy-specific flags
        is_academy_course: isAcademy,
        total_classes: isAcademy ? 7 : 1,
        current_class_day: isAcademy ? 1 : null,
        class_dates: isAcademy ? [bookingData.booked_date] : []
      };

      await dispatch(createBooking(payload));

      toast.success(
        isAcademy
          ? `Imani Academy enrollment confirmed! Full KES ${totalAmount.toLocaleString()} received. We'll contact you to schedule remaining classes.`
          : 'Booking submitted! Deposit received – we will confirm shortly.',
        { duration: 7000 }
      );

      onClose();
    } catch (error) {
      toast.error(error.message || 'Failed to submit booking');
      console.error("Quick booking error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !pkg) return null;

  return (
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
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-ceramic-800">
                Quick Book: {pkg.name}
              </h2>
              {isAcademy && (
                <span className="inline-block mt-2 px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold rounded-full shadow-sm">
                  7-DAY ACADEMY • FULL PAYMENT
                </span>
              )}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-ceramic-600">{pkg.package_type_display}</span>
                <span className="text-ceramic-600">•</span>
                <span className="font-bold text-ceramic-700">
                  KES {isAcademy ? '60,000' : pkg.price}/person
                </span>
                {pkg.requires_wheel && (
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                    <TbRotateDot className="inline mr-1" /> Wheel Required
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-ceramic-500 hover:text-ceramic-700 rounded-full hover:bg-ceramic-100"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {['Policy','Details','Time','Confirm'].map((label, index) => (
              <div key={label} className="flex items-center">
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                  step > index ? 'bg-ceramic-600 text-white border-ceramic-600' :
                  step === index ? 'border-ceramic-600 text-ceramic-600 bg-white' :
                  'border-gray-300 text-gray-400 bg-gray-100'
                }`}>
                  {step > index ? <FaCheckCircle /> : index + 1}
                </div>
                <div className="ml-2 text-sm font-medium text-ceramic-700">
                  {label}
                </div>
                {index < 3 && <div className="w-8 h-0.5 mx-2 bg-gray-300" />}
              </div>
            ))}
          </div>

          {/* Step 0: Policy */}
          {step === 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-ceramic-800 mb-3">
                  Booking Policy
                </h2>
                <p className="text-gray-600">
                  Please review and accept our booking policy before continuing
                </p>
              </div>

              <PolicyAcknowledgment
                onAccept={handlePolicyAccept}
                onCancel={handlePolicyCancel}
              />

              {policyAccepted && selectedPolicy && (
                <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl text-center">
                  <FaShieldAlt className="text-4xl text-green-600 mx-auto mb-4" />
                  <h3 className="font-bold text-green-800 mb-2">Policy Accepted!</h3>
                  <p className="text-green-700 mb-6">
                    You're now following: <strong>{selectedPolicy.name}</strong>
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="px-8 py-3 bg-ceramic-600 text-white rounded-xl font-medium hover:bg-ceramic-700"
                  >
                    Continue to Your Details →
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 1: Customer Details */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              {/* Your existing customer details form */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-ceramic-700 mb-2">
                    <FaUser className="inline mr-2" /> Full Name *
                  </label>
                  <input
                    type="text"
                    value={bookingData.customer_name}
                    onChange={(e) => setBookingData(prev => ({ ...prev, customer_name: e.target.value }))}
                    className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ceramic-700 mb-2">
                      <FaPhone className="inline mr-2" /> Phone *
                    </label>
                    <input
                      type="tel"
                      value={bookingData.customer_phone}
                      onChange={(e) => setBookingData(prev => ({ ...prev, customer_phone: e.target.value }))}
                      className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 outline-none"
                      placeholder="+254712345678"
                    />
                    <p className="text-xs text-ceramic-500 mt-1">
                      Format: +254 followed by 9 digits
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ceramic-700 mb-2">
                      <FaEnvelope className="inline mr-2" /> Email *
                    </label>
                    <input
                      type="email"
                      value={bookingData.customer_email}
                      onChange={(e) => setBookingData(prev => ({ ...prev, customer_email: e.target.value }))}
                      className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ceramic-700 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    value={bookingData.special_requests}
                    onChange={(e) => setBookingData(prev => ({ ...prev, special_requests: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 outline-none"
                    placeholder="Any allergies, special occasions, or requirements..."
                  />
                </div>
              </div>

              <div className="flex justify-between pt-6 border-t border-ceramic-200">
                <button
                  onClick={onClose}
                  className="px-6 py-3 border-2 border-ceramic-300 text-ceramic-700 rounded-xl font-medium hover:bg-ceramic-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (validateStep1()) {
                      setStep(2);
                    }
                  }}
                  className="px-6 py-3 bg-ceramic-600 text-white rounded-xl font-medium hover:bg-ceramic-700 flex items-center gap-2"
                >
                  Continue to Time Selection
                  <FaCalendarAlt />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              {/* People Counter */}
              <div className="p-5 bg-ceramic-50 rounded-xl border border-ceramic-200">
                <label className="block text-lg font-medium text-ceramic-800 mb-3">
                  <FaUsers className="inline mr-2" />
                  How many people are you booking for?
                </label>

                <div className="flex items-center gap-4 max-w-xs">
                  <button
                    type="button"
                    onClick={() => handlePeopleChange(-1)}
                    disabled={bookingData.number_of_people <= 1}
                    className="w-12 h-12 rounded-full border-2 border-ceramic-300 flex items-center justify-center disabled:opacity-50 hover:bg-gray-100 text-xl font-bold transition"
                  >
                    -
                  </button>

                  <input
                    type="number"
                    min="1"
                    max={isAcademy ? 4 : (pkg?.requires_wheel ? pkg.max_participants : 20)}
                    value={bookingData.number_of_people}
                    onChange={(e) => {
                      let val = parseInt(e.target.value) || 1;
                      if (val < 1) val = 1;

                      const maxAllowed = isAcademy ? 4 : (pkg?.requires_wheel ? pkg.max_participants : 20);

                      if (val > maxAllowed) {
                        if (isAcademy || pkg?.requires_wheel) {
                          handlePeopleChange(maxAllowed - bookingData.number_of_people + 1);
                          return;
                        }
                        val = maxAllowed;
                      }

                      setBookingData(prev => ({ ...prev, number_of_people: val }));
                      setSelectedTime('');
                    }}
                    className="w-24 px-4 py-3 text-center text-2xl font-bold border-2 border-ceramic-300 rounded-lg focus:ring-4 focus:ring-ceramic-500 focus:border-ceramic-600"
                  />

                  <button
                    type="button"
                    onClick={() => handlePeopleChange(1)}
                    className="w-12 h-12 rounded-full border-2 border-ceramic-300 flex items-center justify-center hover:bg-gray-100 text-xl font-bold transition"
                  >
                    +
                  </button>
                </div>

                <div className="mt-3 text-sm">
                  {isAcademy ? (
                    <div className="text-purple-700">
                      Max 4 people for personalized academy experience
                    </div>
                  ) : pkg.requires_wheel ? (
                    <div className="flex items-center text-amber-700">
                      <TbRotateDot className="mr-2" />
                      <span>Max {pkg.max_participants} people (wheel limited)</span>
                    </div>
                  ) : (
                    <div className="text-ceramic-600">
                      No wheel limit • Recommended: 20 or fewer for best experience
                    </div>
                  )}
                </div>
              </div>

              {/* Date Picker */}
              <div>
                <h3 className="font-bold text-ceramic-800 mb-4">Select Date</h3>
                <div className="border-2 border-ceramic-300 rounded-xl p-4">
                  <DatePicker
                    selected={selectedDate}
                    onChange={handleDateSelect}
                    minDate={new Date()}
                    inline
                    className="w-full"
                  />
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <h3 className="font-bold text-ceramic-800 mb-4">Available Times</h3>
                
                {availabilityLoading ? (
                  <div className="text-center py-8">
                    <FaSpinner className="animate-spin text-2xl text-ceramic-600 mx-auto mb-2" />
                    <p className="text-ceramic-600">Checking availability...</p>
                  </div>
                ) : availableSlots.length > 0 ? (
                  <>
                    {(() => {
                      const filtered = filterAvailableSlots(availableSlots, pkg?.requires_wheel);
                      
                      return filtered.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {filtered.map((slot, index) => (
                            <motion.button
                              key={index}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleTimeSelect(slot)}
                              className={`p-4 rounded-xl border-2 text-center transition-all ${
                                selectedTime === slot.start_time
                                  ? 'border-ceramic-500 bg-ceramic-50 text-ceramic-700 shadow-md'
                                  : 'border-ceramic-300 hover:border-ceramic-400 hover:bg-gray-50'
                              }`}
                            >
                              <div className="font-bold text-lg">{formatTime(slot.start_time)}</div>
                              <div className="text-sm text-ceramic-500 mt-1">
                                {slot.duration_display || 'Standard session'}
                              </div>
                            </motion.button>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 border-2 border-dashed border-ceramic-300 rounded-xl">
                          <FaCalendarAlt className="text-3xl text-ceramic-400 mx-auto mb-2" />
                          <p className="text-ceramic-600">No suitable slots available</p>
                          <p className="text-sm text-ceramic-500 mt-1">
                            Lunch break (1:00 PM – 2:00 PM) is excluded. Try another date.
                          </p>
                        </div>
                      );
                    })()}
                  </>
                ) : (
                  <div className="text-center py-8 border-2 border-dashed border-ceramic-300 rounded-xl">
                    <FaCalendarAlt className="text-3xl text-ceramic-400 mx-auto mb-2" />
                    <p className="text-ceramic-600">No slots available for this date</p>
                    <p className="text-sm text-ceramic-500 mt-1">Try selecting a different date</p>
                  </div>
                )}
              </div>

              <div className="flex justify-between pt-6 border-t border-ceramic-200">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 border-2 border-ceramic-300 text-ceramic-700 rounded-xl font-medium hover:bg-ceramic-50"
                >
                  Back to Details
                </button>
                <button
                  onClick={() => {
                    if (selectedTime) {
                      setStep(3);
                    } else {
                      toast.error('Please select a time slot');
                    }
                  }}
                  disabled={!selectedTime}
                  className="px-6 py-3 bg-ceramic-600 text-white rounded-xl font-medium hover:bg-ceramic-700 disabled:opacity-50 flex items-center gap-2"
                >
                  Continue to Confirm
                  <FaCheckCircle />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              {/* Package Info */}
              <div className="flex items-center gap-4 p-4 bg-ceramic-50 rounded-xl">
                <div className="p-3 bg-gradient-to-r from-ceramic-600 to-ceramic-700 rounded-lg">
                  {pkg.requires_wheel ? (
                    <TbRotateDot className="text-2xl text-white" />
                  ) : pkg.package_type === 'hand_building' ? (
                    <FaHands className="text-2xl text-white" />
                  ) : pkg.package_type === 'painting' ? (
                    <FaPalette className="text-2xl text-white" />
                  ) : (
                    <FaCalendarAlt className="text-2xl text-white" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-ceramic-800">{pkg.name}</h3>
                  {isAcademy && (
                    <p className="text-sm text-purple-700">7-Day Systematic Course • 20 hrs total</p>
                  )}
                  <p className="text-sm text-ceramic-600">{pkg.duration_display}</p>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="bg-gradient-to-br from-ceramic-50 to-ceramic-100 rounded-2xl p-6 border border-ceramic-300">
                <h3 className="font-bold text-ceramic-800 mb-4 text-center">
                  {isAcademy ? "Full Course Payment" : "Payment Breakdown"}
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-ceramic-600">Date & Time</span>
                    <span className="font-medium text-right">
                      {new Date(bookingData.booked_date).toLocaleDateString('en-GB', { 
                        weekday: 'short', 
                        day: 'numeric', 
                        month: 'short' 
                      })}<br/>
                      {formatTime(bookingData.session_start)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-ceramic-600">Group Size</span>
                    <span className="font-medium">
                      {bookingData.number_of_people} person{bookingData.number_of_people > 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="pt-4 border-t border-ceramic-300">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total to Pay Now</span>
                      <span className="text-green-700">
                        KES {((isAcademy ? 60000 : 1000) * bookingData.number_of_people).toLocaleString()}

                      </span>
                    </div>

                    {isAcademy ? (
                      <p className="text-sm text-gray-600 mt-2 italic">
                        Full course fee – no balance payable on-site
                      </p>
                    ) : (
                      <>
                        <div className="flex justify-between text-green-600 mt-2">
                          <span>Deposit (Deductible)</span>
                          <span className="font-bold">KES {(1000 * bookingData.number_of_people).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-ceramic-700 mt-2">
                          <span>Balance (Pay On-site)</span>
                          <span className="font-medium">
                            KES {((pkg.price * bookingData.number_of_people) - (1000 * bookingData.number_of_people)).toLocaleString()}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Payment Note */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> {
                    isAcademy 
                      ? "Pay the full course fee now via M-Pesa (Paybill: 542542, Account: 886688). We'll contact you to schedule remaining classes."
                      : "Pay the deposit now via M-Pesa (Paybill: 542542, Account: 886688). The deposit is fully deductible from your final bill on the day."
                  }
                </p>
              </div>

              <div className="flex justify-between pt-6 border-t border-ceramic-200">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 border-2 border-ceramic-300 text-ceramic-700 rounded-xl font-medium hover:bg-ceramic-50"
                >
                  Back to Time Selection
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Processing...
                    </>
                  ) : isAcademy ? (
                    'Confirm Full Payment & Enroll'
                  ) : (
                    'Confirm & Book Now'
                  )}
                  <FaCheckCircle />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default QuickBookingModal;