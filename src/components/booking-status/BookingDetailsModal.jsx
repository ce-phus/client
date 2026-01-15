import React from 'react';
import { motion } from 'framer-motion';
import {
  FaClipboardList,
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaCheckCircle,
  FaSpinner,
  FaTimesCircle,
  FaExclamationTriangle,
  FaPrint,
  FaShareAlt,
  FaCalendarCheck,
  FaCalendarTimes,
  FaMapMarkerAlt,
  FaWheelchair,
  FaPhone,
  FaEnvelope,
  FaUser
} from 'react-icons/fa';
import { formatDate, formatTime, getStatusColor } from '../../utils/formatters';
import StatusIcon from '../StatusIcon';

const BookingDetailsModal = ({ isOpen, onClose, booking, onReschedule, onCancel }) => {
  if (!isOpen) return null;

//   const StatusIcon = getStatusIcon(booking.payment_status);
  const statusColor = getStatusColor(booking.payment_status);

  const handlePrintReceipt = () => {
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt - ${booking.booking_reference}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .receipt { max-width: 400px; margin: 0 auto; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #b5886a; padding-bottom: 20px; }
          .details { margin: 20px 0; }
          .detail-row { display: flex; justify-content: space-between; margin: 8px 0; }
          .total { font-weight: bold; border-top: 2px solid #000; padding-top: 15px; margin-top: 20px; }
          .logo { color: #b5886a; font-size: 24px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="receipt">
          <div class="header">
            <div class="logo">Imani Ceramics</div>
            <p>Booking Receipt</p>
          </div>
          <div class="details">
            <div class="detail-row">
              <span>Reference:</span>
              <span>${booking.booking_reference}</span>
            </div>
            <div class="detail-row">
              <span>Date:</span>
              <span>${formatDate(booking.booked_date)}</span>
            </div>
            <div class="detail-row">
              <span>Time:</span>
              <span>${formatTime(booking.session_start)}</span>
            </div>
            <div class="detail-row">
              <span>Package:</span>
              <span>${booking.package?.name || booking.package_details?.name}</span>
            </div>
            <div class="detail-row">
              <span>People:</span>
              <span>${booking.number_of_people}</span>
            </div>
            <div class="detail-row">
              <span>Customer:</span>
              <span>${booking.customer_name}</span>
            </div>
            <div class="detail-row total">
              <span>Total:</span>
              <span>KES ${booking.total_amount?.toLocaleString() || '0'}</span>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const handleShareBooking = () => {
    const shareText = `My Imani Ceramics Booking:\nReference: ${booking.booking_reference}\nDate: ${formatDate(booking.booked_date)}\nTime: ${formatTime(booking.session_start)}\nPackage: ${booking.package?.name || booking.package_details?.name}\nPeople: ${booking.number_of_people}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Ceramics Booking',
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(shareText);
    }
  };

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
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-ceramic-600 to-ceramic-700 rounded-xl">
                <FaClipboardList className="text-2xl text-ceramic-50" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-ceramic-800">
                  Booking Details
                </h2>
                <p className="text-ceramic-600">{booking.booking_reference}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-ceramic-500 hover:text-ceramic-700"
            >
              ✕
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Booking Info */}
            <div className="space-y-6">
              {/* Status Card */}
              <div className={`p-6 rounded-2xl border ${statusColor}`}>
                <div className="flex items-center gap-3 mb-4">
                  <StatusIcon status={booking.payment_status} />
                  <h3 className="text-xl font-bold">{booking.status_display || booking.payment_status}</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Booking Date</span>
                    <span className="font-medium">{formatDate(booking.created_at)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Session Date</span>
                    <span className="font-medium">{formatDate(booking.booked_date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time</span>
                    <span className="font-medium">{formatTime(booking.session_start)} - {formatTime(booking.session_end)}</span>
                  </div>
                </div>
              </div>

              {/* Package Details */}
              <div className="bg-ceramic-50 rounded-2xl p-6">
                <h3 className="font-bold text-ceramic-800 mb-4">Package Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Package</span>
                    <span className="font-medium">{booking.package?.name || booking.package_details?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration</span>
                    <span>{booking.duration_display || booking.package?.duration_display}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>People</span>
                    <span>{booking.number_of_people}</span>
                  </div>
                  {(booking.package?.requires_wheel || booking.package_details?.requires_wheel) && (
                    <div className="flex justify-between">
                      <span>Assigned Wheels</span>
                      <div className="flex gap-2">
                        {booking.assigned_wheels_info?.map((wheel, idx) => (
                          <span key={idx} className="px-2 py-1 bg-ceramic-100 text-ceramic-700 rounded text-sm">
                            Wheel {wheel.wheel_number}
                          </span>
                        ))}
                        {(!booking.assigned_wheels_info || booking.assigned_wheels_info.length === 0) && (
                          <span className="text-sm text-ceramic-500">To be assigned</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Customer Info */}
              <div className="bg-ceramic-50 rounded-2xl p-6">
                <h3 className="font-bold text-ceramic-800 mb-4">Customer Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Name</span>
                    <span className="font-medium">{booking.customer_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phone</span>
                    <span className="font-medium">{booking.customer_phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email</span>
                    <span className="font-medium">{booking.customer_email}</span>
                  </div>
                  {booking.special_requests && (
                    <div>
                      <div className="text-sm text-ceramic-600 mb-1">Special Requests</div>
                      <div className="bg-white p-3 rounded-lg border border-ceramic-200">
                        {booking.special_requests}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Payment & Actions */}
            <div className="space-y-6">
              {/* Payment Summary */}
              <div className="bg-gradient-to-br from-ceramic-50 to-ceramic-100 rounded-2xl p-6 border border-ceramic-300">
                <h3 className="font-bold text-ceramic-800 mb-4">Payment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Package Amount</span>
                    <span>KES {booking.package_amount?.toLocaleString() || '0'}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Deposit Paid</span>
                    <span>- KES {booking.booking_fee_paid?.toLocaleString() || '0'}</span>
                  </div>
                  <div className="pt-3 border-t border-ceramic-300">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Remaining Due</span>
                      <span>KES {((booking.total_amount || 0) - (booking.booking_fee_paid || 0)).toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-ceramic-600 mt-1">
                      Payable on the day of your session
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={handlePrintReceipt}
                  className="w-full py-3 bg-white border-2 border-ceramic-600 text-ceramic-600 rounded-xl font-medium hover:bg-ceramic-50 transition flex items-center justify-center gap-2"
                >
                  <FaPrint />
                  Print Receipt
                </button>
                
                <button
                  onClick={handleShareBooking}
                  className="w-full py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-xl font-medium hover:bg-blue-50 transition flex items-center justify-center gap-2"
                >
                  <FaShareAlt />
                  Share Booking
                </button>

                {booking.payment_status === 'confirmed' && (
                  <>
                    <button
                      onClick={onReschedule}
                      className="w-full py-3 bg-yellow-600 text-white rounded-xl font-medium hover:bg-yellow-700 transition flex items-center justify-center gap-2"
                    >
                      <FaCalendarCheck />
                      Reschedule Booking
                    </button>
                    
                    <button
                      onClick={onCancel}
                      className="w-full py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition flex items-center justify-center gap-2"
                    >
                      <FaCalendarTimes />
                      Cancel Booking
                    </button>
                  </>
                )}

                <button
                  onClick={() => window.open('https://maps.google.com/?q=Imani+Ceramics+Nairobi', '_blank')}
                  className="w-full py-3 bg-gradient-to-r from-ceramic-600 to-ceramic-700 text-white rounded-xl font-medium hover:opacity-90 transition flex items-center justify-center gap-2"
                >
                  <FaMapMarkerAlt />
                  Get Directions to Studio
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BookingDetailsModal;