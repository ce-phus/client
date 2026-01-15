import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaWheelchair, 
  FaHands, 
  FaPalette, 
  FaUsers,
  FaClock,
  FaCalendarAlt,
  FaCheckCircle,
  FaSpinner,
  FaTimesCircle,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMoneyBillWave,
  FaShieldAlt,
  FaMapMarkerAlt 
} from 'react-icons/fa';
import { map } from '../assets';
import { TbRotateDot } from "react-icons/tb";
import { toast } from 'react-hot-toast';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { 
  fetchPackages, 
  checkPackageAvailability,
  selectPackage 
} from '../actions/packageActions';
import { 
  createBooking,
  checkAvailability 
} from '../actions/bookingActions';
import { fetchStudioStatus } from '../actions/studioActions';
import { filterAvailableSlots } from '../utils/slot';
import { PolicyAcknowledgment } from '../components';

const BookingUI = () => {
  const dispatch = useDispatch();
  
  // Get state from Redux
  const { packages, loading: packagesLoading, availability } = useSelector(state => state.packages);
  const { studioStatus } = useSelector(state => state.studio);
  const { loading: bookingLoading, currentBooking } = useSelector(state => state.bookings);
  
  // State for booking flow
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [step, setStep] = useState(0);
const [policyAccepted, setPolicyAccepted] = useState(false);
const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [bookingData, setBookingData] = useState({
    package: null,
    number_of_people: 1,
    booked_date: '',
    session_start: '',
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    special_requests: '',
    payment_reference: '' // For M-Pesa transaction code
  });
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState('');
  const [errors, setErrors] = useState({});

  const isAcademy = selectedPackage?.name === "Imani Academy Package" 
  
  // Fetch packages and status on mount
  useEffect(() => {
    dispatch(fetchPackages());
    dispatch(fetchStudioStatus());
  }, [dispatch]);
  
  // Fetch availability when package or date changes
  useEffect(() => {
    if (selectedPackage && selectedDate && step === 3) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      dispatch(checkPackageAvailability(selectedPackage.id, dateStr, bookingData.number_of_people));
    }
  }, [selectedPackage, selectedDate, bookingData.number_of_people, dispatch, step]);
  
  // Update available slots
  useEffect(() => {
    if (availability && availability.available_slots) {
      setAvailableSlots(availability.available_slots);
    }
  }, [availability]);
  
  // Validate form fields
  const validateFields = (fields) => {
    const newErrors = {};
    if (fields.includes('customer_name') && !bookingData.customer_name.trim()) {
      newErrors.customer_name = 'Name is required';
    }
    if (fields.includes('customer_phone')) {
      if (!bookingData.customer_phone.trim()) {
        newErrors.customer_phone = 'Phone is required';
      } else if (!/^\+254\d{9}$/.test(bookingData.customer_phone)) {
        newErrors.customer_phone = 'Phone should be in +254 format (e.g., +254712345678)';
      }
    }
    if (fields.includes('customer_email')) {
      if (!bookingData.customer_email.trim()) {
        newErrors.customer_email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.customer_email)) {
        newErrors.customer_email = 'Invalid email format';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    setErrors(prev => ({ ...prev, [name]: '' }));
  };
  
  // Handle package selection
  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg);
    setBookingData(prev => ({
      ...prev,
      package: pkg.id,
      number_of_people: Math.min(prev.number_of_people, pkg.max_participants)
    }));
  };
  
  // Handle date selection
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    const dateStr = date.toISOString().split('T')[0];
    setBookingData(prev => ({ ...prev, booked_date: dateStr }));
    setSelectedTime('');
    setAvailableSlots([]);
  };
  
  // Handle time slot selection
  const handleTimeSelect = (slot) => {
    setSelectedTime(slot.start_time);
    setBookingData(prev => ({
      ...prev,
      session_start: slot.start_time,
      session_end: slot.end_time
    }));
  };

const handlePolicyAccept = (acceptedRule) => {
    setSelectedPolicy(acceptedRule);
    setPolicyAccepted(true);
    setStep(1);
    toast.success(`Policy "${acceptedRule.name}" accepted! You may now proceed with booking.`);
};

  const handlePolicyCancel = () => {
    toast.error('Booking cancelled. You must accept the policies to continue.');
    setStep(0);
  };

  
  const handlePeopleChange = (delta) => {
    const current = bookingData.number_of_people;
    
    // Detect if this is the Imani Academy Package
    const isAcademy = selectedPackage?.name === "Imani Academy Package" || 
                      selectedPackage?.id === 10; // Use ID if name might change

    // Set max allowed based on package type
    let maxAllowed;
    if (isAcademy) {
      maxAllowed = 4; // Recommended max for quality/personalized instruction
    } else if (selectedPackage?.requires_wheel) {
      maxAllowed = selectedPackage.max_participants || 8; // Wheel packages usually 8 max
    } else {
      maxAllowed = 20; // Non-wheel normal packages - soft limit
    }

    let newCount = current + delta;

    // When increasing, check against max and show appropriate message
    if (delta > 0 && newCount > maxAllowed) {
      if (isAcademy) {
        // Special friendly popup for Academy package
        toast.custom(
          (t) => (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="max-w-md p-6 bg-white rounded-2xl shadow-2xl border border-purple-300 text-center"
            >
              <div className="flex items-center justify-center mb-3">
                <FaUsers className="text-3xl text-purple-600 mr-3" />
                <h3 className="text-xl font-bold text-purple-800">
                  Group Size Limit Reached
                </h3>
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">
                The Imani Academy Package is designed for a maximum of 4 people per group to ensure personalized instruction and the best learning experience.
              </p>
              
              <p className="text-gray-600 mb-6">
                For larger groups (5+ people), please book multiple separate groups or contact us directly for custom arrangements.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => toast.dismiss(t.id)}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
                >
                  Understood
                </button>
                
                <button
                  onClick={() => {
                    toast.dismiss(t.id);
                    setStep(2); // Back to package selection
                  }}
                  className="px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 font-medium"
                >
                  Choose Another Package
                </button>
              </div>
            </motion.div>
          ),
          { duration: 10000, position: "top-center", id: "academy-group-limit" }
        );
      } 
      else if (selectedPackage?.requires_wheel) {
        // Existing wheel limit toast (keep your current one)
        toast.custom(
          (t) => (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="max-w-md p-6 bg-white rounded-2xl shadow-2xl border border-ceramic-300 text-center"
            >
              <div className="flex items-center justify-center mb-3">
                <TbRotateDot className="text-2xl text-ceramic-600 mr-2" />
                <h3 className="text-xl font-bold text-ceramic-700">
                  Wheel Limit Reached!
                </h3>
              </div>
              <div className="text-gray-700 mb-4 text-left space-y-2">
                <p>This package requires a pottery wheel, which has a maximum of {maxAllowed} people per session.</p>
                <p className="font-medium">For larger groups, you have two options:</p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>Make additional bookings for next available time slots</li>
                  <li>Choose non-wheel packages like Package 3 (Hand Building) or Package 5 (Bisque Painting)</li>
                </ol>
              </div>
              <div className="flex gap-3 justify-center mt-4">
                <button onClick={() => toast.dismiss(t.id)} className="px-6 py-2 bg-ceramic-600 text-white rounded-lg hover:bg-ceramic-700">
                  Got it
                </button>
                <button onClick={() => { toast.dismiss(t.id); setStep(2); }} className="px-6 py-2 border border-ceramic-600 text-ceramic-600 rounded-lg hover:bg-ceramic-50">
                  Change Package
                </button>
              </div>
            </motion.div>
          ),
          { duration: 8000, position: "top-center" }
        );
      } 
      else {
        // Non-wheel normal package - soft warning only
        toast.custom(
          (t) => (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="max-w-md p-6 bg-white rounded-2xl shadow-2xl border border-blue-300 text-center"
            >
              <div className="text-lg font-bold text-blue-700 mb-3">
                Large Group Notice
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                You're booking for {newCount} people. For the best experience, we recommend groups of 20 or fewer. Larger groups may need to split across multiple sessions.
              </p>
              <button onClick={() => toast.dismiss(t.id)} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Continue Anyway
              </button>
            </motion.div>
          ),
          { duration: 5000, position: "top-center" }
        );
      }

      // Clamp to max allowed (hard limit for wheel & academy, soft for others)
      newCount = maxAllowed;
    }

    // Always ensure minimum 1
    newCount = Math.max(1, newCount);

    // Update state
    setBookingData(prev => ({ ...prev, number_of_people: newCount }));
    setSelectedTime('');
  };
  // Format time
  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };
  
  // Calculate package price (this is now the full amount paid upfront)
  const calculatePackagePrice = () => (selectedPackage?.price || 0) * bookingData.number_of_people;
  
  // Check step validity
  const isStepValid = () => {
      switch (step) {
          case 0:
              return policyAccepted;
          case 1:
              return validateFields(['customer_name', 'customer_phone', 'customer_email']);
          case 2:
              return selectedPackage !== null;
          case 3:
              return bookingData.booked_date && bookingData.session_start;
          case 4:
              return true;
          default:
              return false;
      }
  };
  
  // Handle next step
  const handleNextStep = () => {
      if (step === 0) {
          // If at policy step, check if accepted
          if (!policyAccepted) {
              toast.error('Please accept the booking policies first');
              return;
          }
          setStep(1);
      } else if (step === 1) {
          // Store policy ID when moving to package selection
          if (selectedPolicy) {
              setBookingData(prev => ({
                  ...prev,
                  booking_rule: selectedPolicy.id
              }));
          }
          
          if (validateFields(['customer_name', 'customer_phone', 'customer_email'])) {
              setStep(2);
          } else {
              toast.error('Please fill all required fields correctly');
          }
      } else if (step === 2) {
          if (selectedPackage !== null) {
              setStep(3);
          } else {
              toast.error('Please select a package');
          }
      } else if (step === 3) {
          if (bookingData.booked_date && bookingData.session_start) {
              setStep(4);
          } else {
              toast.error('Please select date and time');
          }
      }
  };

const handleConfirmPayment = async () => {
  if (!bookingData.payment_reference.trim()) {
    setErrors({ payment_reference: 'Please enter your M-Pesa confirmation code' });
    toast.error('M-Pesa confirmation code is required');
    return;
  }

  const isAcademy = selectedPackage?.name === "Imani Academy Package" || selectedPackage?.id === 10;
  
  // Calculate correct amounts based on package type
  let bookingFeePaid, packageAmount, totalAmount;
  
  if (isAcademy) {
    // Full course fee per person × number of people
    bookingFeePaid = 60000 * bookingData.number_of_people;
    packageAmount = bookingFeePaid; // Full amount counts as package fee too
    totalAmount = bookingFeePaid;
  } else {
    // Normal packages: 1,000 KES deposit per person
    bookingFeePaid = 1000 * bookingData.number_of_people;
    packageAmount = selectedPackage.price * bookingData.number_of_people;
    totalAmount = packageAmount + bookingFeePaid;
  }

  try {
    const payload = {
      ...bookingData,
      payment_reference: bookingData.payment_reference,
      payment_status: 'pending',
      // Explicitly send pricing fields so backend doesn't default to 0
      booking_fee_paid: bookingFeePaid,
      package_amount: packageAmount,
      total_amount: totalAmount,
    };

    const result = await dispatch(createBooking(payload));

    console.log("Booking creation result:", result);
    console.log("Payload sent:", payload);

    toast.success(
      isAcademy
        ? `Imani Academy enrollment confirmed for ${bookingData.number_of_people} person${bookingData.number_of_people > 1 ? 's' : ''}! Full KES ${bookingFeePaid.toLocaleString()} received.`
        : 'Booking submitted! Deposit received – we will confirm shortly.',
      { duration: 7000 }
    );

    // Reset form...
    setStep(1);
    setSelectedPackage(null);
    setBookingData({
      package: null,
      number_of_people: 1,
      booked_date: '',
      session_start: '',
      customer_name: '',
      customer_phone: '',
      customer_email: '',
      special_requests: '',
      payment_reference: ''
    });
    setSelectedDate(new Date());
    setAvailableSlots([]);
    setSelectedTime('');

  } catch (error) {
    console.error("Booking error:", error);
    toast.error(
      error.message || 
      (isAcademy ? 'Failed to enroll in Academy Package' : 'Failed to submit booking')
    );
  }
};

  const progressSteps = ['Policies', 'Your Details', 'Choose Package', 'Date & Time', 'Confirm & Pay'];
  
  // Loading state
  if (packagesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-ceramic-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8 mt-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-ceramic-800 mb-4">
            Book Your Ceramic Experience
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Provide your details, choose a package, select time, and pay booking fee to reserve.
          </p>
          
          {/* Studio Status */}
          {studioStatus && (
            <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
              <div className={`w-2 h-2 rounded-full ${studioStatus.studio?.is_open ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-sm font-medium text-gray-700">
                {studioStatus.studio?.is_open ? 'Studio Open' : 'Studio Closed'} • 
                {studioStatus.today?.available_wheels} wheels available
              </span>
            </div>
          )}
        </motion.div>
        
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-8 overflow-x-auto">
            {progressSteps.map((label, index) => (
              <div key={label} className="flex items-center min-w-max">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  step > index ? 'bg-ceramic-600 border-ceramic-600 text-white' :
                  step === index ? 'bg-white border-ceramic-600 text-ceramic-600' :
                  'bg-gray-100 border-gray-300 text-gray-400'
                } font-semibold`}>
                  {step > index ? <FaCheckCircle /> : index + 1}
                </div>
                <div className={`ml-2 text-sm font-medium min-w-max ${
                  step >= index ? 'text-ceramic-700' : 'text-gray-500'
                }`}>
                  {label}
                </div>
                {index < progressSteps.length - 1 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    step > index ? 'bg-ceramic-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        
        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">

            {step === 0 && (
              <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
              >
                  <PolicyAcknowledgment 
                      onAccept={handlePolicyAccept}
                      onCancel={handlePolicyCancel}
                  />
                  
                  {/* Optional: Add a visible "Proceed" button after accepting */}
                  {policyAccepted && selectedPolicy && (
                      <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white rounded-2xl shadow-lg p-8"
                      >
                          <div className="flex items-center justify-between mb-6">
                              <div>
                                  <h3 className="text-xl font-bold text-ceramic-800">
                                      <FaCheckCircle className="inline mr-2 text-green-500" />
                                      Policy Accepted
                                  </h3>
                                  <p className="text-ceramic-600">
                                      You've accepted the "{selectedPolicy.name}" policy
                                  </p>
                              </div>
                              <div className="flex items-center gap-2">
                                  <span className="px-3 py-1 bg-ceramic-100 text-ceramic-800 rounded-full text-sm font-medium">
                                      Booking Fee: {parseFloat(selectedPolicy.booking_fee_percent) === 100 ? '1000 KES' : '50%'}
                                  </span>
                                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                      Cancellation: {selectedPolicy.cancellation_hours}h
                                  </span>
                              </div>
                          </div>
                          
                          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mb-6">
                              <div className="flex items-center mb-4">
                                  <FaShieldAlt className="text-green-600 text-xl mr-3" />
                                  <h4 className="font-bold text-green-800">Ready to Continue</h4>
                              </div>
                              <p className="text-green-700 mb-4">
                                  You can now proceed to provide your details and book your ceramic experience.
                                  Remember, your booking will follow the accepted policy terms.
                              </p>
                              
                              <div className="flex justify-end">
                                  <button
                                      onClick={() => setStep(1)}
                                      className="px-8 py-3 bg-gradient-to-r from-ceramic-600 to-ceramic-700 text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center gap-2"
                                  >
                                      <FaCheckCircle />
                                      Proceed to Your Details →
                                  </button>
                              </div>
                          </div>
                          
                          <div className="text-center text-sm text-gray-500">
                              You can review policies anytime from the sidebar or by clicking "Back"
                          </div>
                      </motion.div>
                  )}
              </motion.div>
            )}

              {/* Step 1: Customer Details */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Details</h2>
                  <p className="text-gray-600 mb-6">
                    Provide your information and how many people you're booking for.
                  </p>
                  <form onSubmit={(e) => { e.preventDefault(); handleNextStep(); }}>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <FaUser className="inline mr-2" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="customer_name"
                          value={bookingData.customer_name}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-ceramic-500 focus:border-transparent ${
                            errors.customer_name ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="Enter your full name"
                        />
                        {errors.customer_name && <p className="text-red-500 text-sm mt-1">{errors.customer_name}</p>}
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <FaPhone className="inline mr-2" />
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="customer_phone"
                            value={bookingData.customer_phone}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-ceramic-500 focus:border-transparent ${
                              errors.customer_phone ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="+254712345678"
                          />
                          {errors.customer_phone && <p className="text-red-500 text-sm mt-1">{errors.customer_phone}</p>}
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <FaEnvelope className="inline mr-2" />
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="customer_email"
                            value={bookingData.customer_email}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-ceramic-500 focus:border-transparent ${
                              errors.customer_email ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="your@email.com"
                          />
                          {errors.customer_email && <p className="text-red-500 text-sm mt-1">{errors.customer_email}</p>}
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Special Requests (optional)
                        </label>
                        <textarea
                          name="special_requests"
                          value={bookingData.special_requests}
                          onChange={handleInputChange}
                          rows={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ceramic-500 focus:border-transparent"
                          placeholder="Any allergies, accessibility needs, or special requests..."
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end mt-8 pt-6 border-t border-gray-200">
                      <button
                        type="submit"
                        className="px-8 py-4 bg-ceramic-600 text-white font-medium rounded-lg hover:bg-ceramic-700 transition-colors text-lg"
                      >
                        Continue to Choose Package →
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
              
              {/* Step 2: Package Selection */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Choose Your Package</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {packages.map((pkg) => (
                      <motion.div
                        key={pkg.id}
                        whileHover={{ y: -4 }}
                        className={`border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                          selectedPackage?.id === pkg.id ? 'border-ceramic-500 bg-ceramic-50' : 'border-gray-200 hover:border-ceramic-300'
                        }`}
                        onClick={() => handlePackageSelect(pkg)}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-800">{pkg.name}</h3>
                            
                            {/* Special badge for Academy */}
                            {pkg.name === "Imani Academy Package" && (
                              <span className="inline-block mt-2 px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold rounded-full shadow-sm">
                                7-DAY COURSE • FULL PAYMENT
                              </span>
                            )}

                            <div className="flex items-center gap-2 mt-2">
                              <span className="flex items-center gap-1 text-sm text-gray-600">
                                <FaClock className="text-ceramic-500" />
                                {pkg.name === "Imani Academy Package" ? "20 hrs total (7 classes)" : pkg.duration_display}
                              </span>
                              {pkg.requires_wheel && (
                                <span className="flex items-center gap-1 text-sm text-gray-600">
                                  <TbRotateDot className="text-ceramic-500" />
                                  Wheel (Days 1-5)
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-ceramic-600">
                              KES {pkg.price.toLocaleString()}
                            </div>
                            {pkg.name === "Imani Academy Package" && (
                              <div className="text-sm text-purple-700 font-medium mt-1">
                                Full course fee
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="text-gray-600 mb-4">{pkg.description}</p>

                        {/* Academy special features */}
                        {pkg.name === "Imani Academy Package" && (
                          <div className="bg-purple-50 p-3 rounded-lg mb-4 text-sm">
                            <ul className="list-disc pl-5 space-y-1 text-purple-800">
                              <li>7 days systematic training (20 hrs total)</li>
                              <li>40kg clay included • Tools free</li>
                              <li>10% discount on firing/painting</li>
                              <li>Remaining classes scheduled after first session</li>
                            </ul>
                          </div>
                        )}

                        {/* Normal features */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FaUsers className="text-gray-400" />
                            <span className="text-sm text-gray-600">
                              Max {pkg.max_participants} people
                            </span>
                          </div>
                          {selectedPackage?.id === pkg.id && <FaCheckCircle className="text-ceramic-500 text-xl" />}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setStep(1)}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNextStep}
                      disabled={!selectedPackage}
                      className="px-8 py-3 bg-ceramic-600 text-white font-medium rounded-lg hover:bg-ceramic-700 disabled:opacity-50 transition-colors"
                    >
                      Continue to Date & Time
                    </button>
                  </div>
                </motion.div>
              )}
              
              {/* Step 3: Date & Time */}
              {step === 3 && selectedPackage && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">Select Date & Time</h2>
                      <p className="text-gray-600">For {selectedPackage.name}</p>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="text-ceramic-600 hover:text-ceramic-700 font-medium"
                    >
                      Change Package
                    </button>
                  </div>
                  
                  {/* People Counter if applicable */}
                  {selectedPackage.max_participants > 1 && (
                    <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-700">Number of People</h3>
                          <p className="text-sm text-gray-500">
                            {selectedPackage.requires_wheel 
                              ? `Max ${selectedPackage.max_participants} (wheel limited)` 
                              : "Recommended max 20 for best experience"}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => handlePeopleChange(-1)}
                            disabled={bookingData.number_of_people <= 1}
                            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 hover:bg-gray-100 transition"
                          >
                            -
                          </button>
                          <span className="text-2xl font-bold text-gray-800 w-8 text-center">
                            {bookingData.number_of_people}
                          </span>
                          <button
                            onClick={() => handlePeopleChange(1)}
                            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Date Picker */}
                  <div className="mb-8">
                    <h3 className="font-medium text-gray-700 mb-4">Select Date</h3>
                    <div className="border border-gray-300 rounded-lg p-4">
                      <DatePicker
                        selected={selectedDate}
                        onChange={handleDateSelect}
                        minDate={new Date()}
                        inline
                      />
                    </div>
                  </div>
                  
                  {/* Time Slots */}
                  <div>
                    <h3 className="font-medium text-gray-700 mb-4">Available Times</h3>
                    
                    {availability?.loading ? (
                      <div className="text-center py-8">
                        <FaSpinner className="animate-spin text-2xl text-ceramic-600 mx-auto mb-2" />
                        <p className="text-gray-600">Checking...</p>
                      </div>
                    ) : availableSlots.length > 0 ? (
                      <>
                        {(() => {
                          // Apply filtering: exclude 13:00-14:00 + sharp hours for wheel packages
                          const filteredSlots = filterAvailableSlots(availableSlots, selectedPackage?.requires_wheel);
                          
                          return filteredSlots.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                              {filteredSlots.map((slot, index) => (
                                <motion.button
                                  key={index}
                                  whileHover={{ scale: 1.02 }}
                                  className={`p-4 rounded-lg border-2 text-center ${
                                    selectedTime === slot.start_time
                                      ? 'border-ceramic-500 bg-ceramic-50 text-ceramic-700'
                                      : 'border-gray-200 hover:border-ceramic-300 hover:bg-gray-50'
                                  }`}
                                  onClick={() => handleTimeSelect(slot)}
                                >
                                  <div className="font-semibold">{formatTime(slot.start_time)}</div>
                                  <div className="text-sm text-gray-500 mt-1">
                                    {slot.duration_display}
                                  </div>
                                </motion.button>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                              <FaCalendarAlt className="text-3xl text-gray-400 mx-auto mb-2" />
                              <p className="text-gray-600">No available slots</p>
                              <p className="text-sm text-gray-500 mt-1">
                                Lunch break (1:00 PM – 2:00 PM) is excluded. Try another time or date.
                              </p>
                            </div>
                          );
                        })()}
                      </>
                    ) : (
                      <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                        <FaCalendarAlt className="text-3xl text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">No slots available</p>
                        <p className="text-sm text-gray-500 mt-1">Choose another date</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNextStep}
                      disabled={!isStepValid()}
                      className="px-8 py-3 bg-ceramic-600 text-white font-medium rounded-lg hover:bg-ceramic-700 disabled:opacity-50 transition-colors"
                    >
                      Review & Pay
                    </button>
                  </div>
                </motion.div>
              )}
              
              {/* Step 4: Confirm & Pay */}
              {step === 4 && selectedPackage && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Confirm & Pay Booking Fee</h2>
                  <p className="text-gray-600 mb-8">
                    Pay the booking fee (1000 KES per person – deductible from total bill) to reserve your slot. 
                    Package fee and optional charges (firing, glazing, extra clay) are paid on-site after your session.
                  </p>
                  
                  {/* Summary Sections */}
                  <div className="space-y-6 mb-8">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="font-bold text-gray-700 mb-4">Your Details</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-gray-500">Name</div>
                          <div>{bookingData.customer_name}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Phone</div>
                          <div>{bookingData.customer_phone}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Email</div>
                          <div>{bookingData.customer_email}</div>
                        </div>
                      </div>
                      {bookingData.special_requests && (
                        <div className="mt-4">
                          <div className="text-sm text-gray-500">Requests</div>
                          <div>{bookingData.special_requests}</div>
                        </div>
                      )}
                    </div>
                    
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="font-bold text-gray-700 mb-4">Package & Time</h3>
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span>Package</span>
                          <span className="font-medium">{selectedPackage.name}</span>
                        </div>

                        {/* People Counter in Step 4 */}
                        <div className="p-5 bg-ceramic-50 rounded-xl">
                          <label className="block text-lg font-medium text-gray-800 mb-3">
                            <FaUsers className="inline mr-2" />
                            How many people are you booking for?
                          </label>

                          <div className="flex items-center gap-4 max-w-xs">
                            <button
                              type="button"
                              onClick={() => handlePeopleChange(-1)}
                              disabled={bookingData.number_of_people <= 1}
                              className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center disabled:opacity-50 hover:bg-gray-100 text-xl font-bold transition"
                            >
                              -
                            </button>

                            <input
                              type="number"
                              min="1"
                              max={selectedPackage?.requires_wheel ? selectedPackage.max_participants : undefined}
                              value={bookingData.number_of_people}
                              onChange={(e) => {
                                let val = parseInt(e.target.value) || 1;
                                if (val < 1) val = 1;

                                // For wheel packages, enforce max
                                if (selectedPackage?.requires_wheel) {
                                  val = Math.min(val, selectedPackage.max_participants);
                                }

                                setBookingData(prev => ({ ...prev, number_of_people: val }));
                                setSelectedTime(''); 
                              }}
                              className="w-24 px-4 py-3 text-center text-2xl font-bold border-2 border-ceramic-300 rounded-lg focus:ring-4 focus:ring-ceramic-500 focus:border-ceramic-600"
                            />

                            <button
                              type="button"
                              onClick={() => handlePeopleChange(1)}
                              className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 text-xl font-bold transition"
                            >
                              +
                            </button>
                          </div>

                          {selectedPackage && (
                            <div className="mt-3 text-sm">
                              {selectedPackage.requires_wheel ? (
                                <div className="flex items-center text-amber-700">
                                  <TbRotateDot className="mr-2" />
                                  <span>Max {selectedPackage.max_participants} people (wheel limited)</span>
                                </div>
                              ) : (
                                <div className="text-gray-600">
                                  <span>No wheel limit • Recommended: 20 or fewer for best experience</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex justify-between">
                          <span>Date</span>
                          <span>{new Date(bookingData.booked_date).toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Time</span>
                          <span>{formatTime(bookingData.session_start)} ({selectedPackage.duration_display})</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-ceramic-50 rounded-xl p-6 border border-ceramic-200">
                      <h3 className="font-bold text-gray-800 mb-4 text-center">
                        {isAcademy ? "Full Course Payment" : "Payment Breakdown"}
                      </h3>

                      {isAcademy ? (
                        <div className="space-y-4 text-center">
                          <div className="text-4xl font-extrabold text-purple-700">
                            KES {(60000 * bookingData.number_of_people).toLocaleString()}
                          </div>
                          <p className="text-lg font-medium text-gray-800">
                            Full Imani Academy Package Fee ({bookingData.number_of_people} person{bookingData.number_of_people > 1 ? 's' : ''})
                          </p>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>7-day systematic course • 20 hours total</p>
                            <p>40kg clay included • Tools free • 10% discount on firing/painting</p>
                            <p className="italic mt-3">
                              No balance payable on-site. Remaining classes scheduled after first session.
                            </p>
                          </div>
                        </div>
                      ) : (
                      <div className="grid grid-cols-2 gap-4 text-center font-medium text-gray-800">
                        {/* Left Column */}
                        <div className="space-y-4 border-r border-gray-300 pr-4">
                          <div className="pb-2 border-b border-gray-300">
                            <p className="text-sm text-gray-600">Total to Pay Now</p>
                            <p className="text-xl font-bold text-green-700">
                              KES {(1000 * bookingData.number_of_people).toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Booking Fee × {bookingData.number_of_people}</p>
                            <p className="text-lg">(Deductible)</p>
                          </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-4 pl-4">
                          <div className="pb-2 border-b border-gray-300">
                            <p className="text-sm text-gray-600">Package Fee × {bookingData.number_of_people}</p>
                            <p className="text-xl font-bold">
                              KES {(selectedPackage.price * bookingData.number_of_people).toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Balance (Pay on-site)</p>
                            <p className="text-lg font-bold text-ceramic-700">
                              KES {((selectedPackage.price * bookingData.number_of_people) - (1000 * bookingData.number_of_people)).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                      )}
                      <p className="text-xs text-gray-600 mt-6 text-center italic">
                      {selectedPackage.name === "Imani Academy Package"
                        ? "Full payment secures your spot. Contact us for scheduling remaining classes."
                        : "Booking fee is fully deductible. Optional charges paid on the day."}
                      </p>
                  </div>
                </div>
                  
                  {/* Payment Instructions */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
                    <h3 className="font-bold text-yellow-800 mb-4 text-center">
                      Pay via M-Pesa
                    </h3>
                    
                    <div className="space-y-3 text-center">
                      <p><strong>Paybill:</strong> 542542</p>
                      <p><strong>Account:</strong> 886688</p>
                      
                      <p className="text-xl font-bold mt-4">
                        Amount: <span className="text-green-700">
                          {isAcademy 
                            ? `KES ${(60000 * bookingData.number_of_people).toLocaleString()}`
                            : `KES ${(1000 * bookingData.number_of_people).toLocaleString()}`}
                        </span>
                      </p>

                      {isAcademy && (
                        <p className="text-sm text-purple-800 mt-2 font-medium">
                          Full course payment required for {bookingData.number_of_people} person{bookingData.number_of_people > 1 ? 's' : ''}
                        </p>
                      )}
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        M-Pesa Confirmation Code *
                      </label>
                      <input
                        type="text"
                        name="payment_reference"
                        value={bookingData.payment_reference}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-ceramic-500 focus:border-transparent ${
                          errors.payment_reference ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="e.g., RKA12B3C4D"
                        autoFocus
                      />
                      {errors.payment_reference && (
                        <p className="text-red-500 text-sm mt-1">{errors.payment_reference}</p>
                      )}
                    </div>
                  </div>
                  
                  {/* Buttons */}
                  <div className="flex justify-between pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setStep(3)}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleConfirmPayment}
                      disabled={bookingLoading || !bookingData.payment_reference.trim()}
                      className="px-8 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center gap-2 transition"
                    >
                      {bookingLoading ? (
                        <>
                          <FaSpinner className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <FaCheckCircle />
                          Submit Booking
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Right Column - Help */}
          <div className="space-y-8 lg:sticky lg:top-8 h-fit">
            {/* Enhanced Need More Help Card */}
            <div className="bg-white border border-ceramic-200 rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-[rgb(var(--color-ceramic-600))] to-[rgb(var(--color-ceramic-700))] p-6 text-white">
                <h3 className="text-xl font-bold mb-1">Need More Help?</h3>
                <p className="text-sm opacity-90">
                  We're here to assist you with your pottery journey
                </p>
              </div>

              <div className="p-6 space-y-8">
                {/* Events, Commercial, Custom Orders */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <h4 className="font-bold text-gray-800 text-lg">
                      For events, commercial shooting, customization order enquiries ONLY
                    </h4>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-green-600 text-xl" />
                      <div>
                        <p className="font-medium">WhatsApp / Phone:</p>
                        <p>+254 762 196 696</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-green-600 text-xl" />
                      <div>
                        <p className="font-medium">Alternative Phone:</p>
                        <p>+254 718 280 980</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Works Status & Collection */}
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                    <h4 className="font-bold text-gray-800 text-lg">
                      For works’ status update, collection ONLY
                    </h4>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-amber-600 text-xl" />
                      <div>
                        <p className="font-medium">Phone:</p>
                        <p>+254 111 265 353 / +254 713 407 034</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-amber-600 text-xl" />
                      <div>
                        <p className="font-medium">Email:</p>
                        <p>support@imani.co.ke </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location & Map */}
                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-red-600" />
                    Our Location
                  </h4>
                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                    Near Shell Petrol Station, Karen C, off Langata Road, Karen, Nairobi.<br />
                    <span className="font-medium">The 3rd gate on your right</span> if you come down from Langata Road.
                  </p>

                  {/* Map Screenshot */}
                  <div className="rounded-xl overflow-hidden shadow-md border border-gray-200">
                    <img
                      src={map}
                      alt="Map of Karen Shell Service Station - Location of Imani Ceramic Studio"
                      className="w-full h-auto"
                    />
                  </div>

                  <p className="text-xs text-gray-500 mt-2 italic text-center">
                    Look for Shell Karen station → turn right → 3rd gate
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 text-center text-sm text-gray-600 border-t border-gray-200">
                <p className="italic">"Stay Calm and Potter With Imani Ceramic"</p>
              </div>
            </div>

            {/* Policy Summary Card */}
            {step > 0 && selectedPolicy && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6"
                >
                    <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                        <FaCheckCircle className="mr-2 text-green-500" />
                        Policy Summary
                    </h4>
                    <div className="space-y-2 text-sm text-blue-700">
                        <div className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                            <span>Booking fee: {parseFloat(selectedPolicy.booking_fee_percent) === 100 ? '1000 KES' : '50%'} per person</span>
                        </div>
                        <div className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                            <span>Free cancellation: {selectedPolicy.cancellation_hours}h before</span>
                        </div>
                        <div className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                            <span>Wheel packages: Max {selectedPolicy.max_wheel_package_group || 8} people</span>
                        </div>
                        <div className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                            <span>Policy: {selectedPolicy.name}</span>
                        </div>
                    </div>
                </motion.div>
            )}
            
            {/* Booking Status if confirmed */}
            {currentBooking && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <FaCheckCircle className="text-2xl text-green-600" />
                  <h3 className="font-bold text-green-800">Submitted!</h3>
                </div>
                <p className="text-sm text-green-700">Reference: {currentBooking.booking_reference}</p>
                <p className="text-sm text-green-600 mt-1">We'll confirm via email soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingUI;