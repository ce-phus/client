import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCalendarAlt, 
  FaClock, 
  FaUsers, 
  FaEye,
  FaCalendarCheck,
  FaCalendarTimes,
  FaShareAlt,
  FaExpand
} from 'react-icons/fa';
import { formatDate, formatTime, getTimeUntilBooking, getStatusColor } from '../../utils/formatters';
import { toast } from 'react-hot-toast';
import StatusIcon from '../StatusIcon';

const BookingCard = ({ booking, index, onSelect, onReschedule, onCancel }) => {
  const handleShareBooking = (e) => {
    e.stopPropagation();
    const shareText = `My Imani Ceramics Booking:\nReference: ${booking.booking_reference}\nDate: ${formatDate(booking.booked_date)}\nTime: ${formatTime(booking.session_start)}\nPackage: ${booking.package?.name || booking.package_details?.name}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Ceramics Booking',
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success('Booking details copied to clipboard!');
    }
  };

  const statusColor = getStatusColor(booking.payment_status);

  // Handle card click (excluding button areas)
  const handleCardClick = (e) => {
    // Don't trigger if clicking on a button or button's child
    if (e.target.closest('button')) {
      return;
    }
    onSelect();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-lg border border-ceramic-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      {/* Header with status - Make clickable for details */}
      <div 
        className={`px-6 py-4 border-b ${statusColor} cursor-pointer`}
        onClick={handleCardClick}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <StatusIcon status={booking.payment_status} />

            <div>
              <div className={`font-bold ${statusColor.includes('text-') ? statusColor.split(' ').find(c => c.startsWith('text-')) : 'text-ceramic-800'}`}>
                {booking.status_display || booking.payment_status}
              </div>
              <div className="text-sm opacity-80">
                {getTimeUntilBooking(booking.booked_date, booking.session_start)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-ceramic-800">
              {booking.booking_reference}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect();
              }}
              className="p-2 text-ceramic-500 hover:text-ceramic-700 transition"
            >
              <FaExpand />
            </button>
          </div>
        </div>
      </div>

      {/* Booking details - Make clickable for details */}
      <div 
        className="p-6 cursor-pointer"
        onClick={handleCardClick}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-ceramic-800 mb-1">
              {booking.package?.name || booking.package_details?.name}
            </h3>
            <div className="flex items-center gap-4 text-sm text-ceramic-600">
              <span className="flex items-center gap-1">
                <FaCalendarAlt />
                {formatDate(booking.booked_date)}
              </span>
              <span className="flex items-center gap-1">
                <FaClock />
                {formatTime(booking.session_start)}
              </span>
              <span className="flex items-center gap-1">
                <FaUsers />
                {booking.number_of_people} person{booking.number_of_people > 1 ? 's' : ''}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-ceramic-800">
              KES {booking.total_amount?.toLocaleString() || '0'}
            </div>
            <div className="text-sm text-ceramic-500">
              Paid: KES {booking.booking_fee_paid?.toLocaleString() || '0'}
            </div>
          </div>
        </div>

        {/* Quick actions - NOT clickable for details */}
        <div 
          className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-ceramic-100"
          onClick={(e) => e.stopPropagation()} // Stop click propagation in button area
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="px-4 py-2 bg-ceramic-100 text-ceramic-700 rounded-lg hover:bg-ceramic-200 transition flex items-center gap-2"
          >
            <FaEye />
            View Details
          </button>
          {booking.payment_status === 'confirmed' && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Reschedule clicked for:', booking.booking_reference);
                  onReschedule();
                }}
                className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition flex items-center gap-2"
                disabled={!booking.can_reschedule?.can_reschedule}
                title={booking.can_reschedule?.reason}
              >
                <FaCalendarCheck />
                Reschedule
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Cancel clicked for:', booking.booking_reference);
                  onCancel();
                }}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition flex items-center gap-2"
                disabled={!booking.can_cancel?.can_cancel}
                title={booking.can_cancel?.reason}
              >
                <FaCalendarTimes />
                Cancel
              </button>
            </>
          )}
          <button
            onClick={handleShareBooking}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition flex items-center gap-2"
          >
            <FaShareAlt />
            Share
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default BookingCard;