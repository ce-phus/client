import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTimesCircle, FaSpinner } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { toast } from 'react-hot-toast';
import { cancelBooking } from '../../actions/bookingActions';

const CancelModal = ({ isOpen, onClose, booking, onSuccess }) => {
  const dispatch = useDispatch();
  const [cancelReason, setCancelReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!cancelReason.trim()) {
      toast.error('Please provide a cancellation reason');
      return;
    }

    setIsLoading(true);
    try {
      await dispatch(cancelBooking(booking.id, cancelReason));
      toast.success('Booking cancelled successfully');
      onSuccess();
    } catch (error) {
      toast.error(error.message || 'Failed to cancel booking');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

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
        className="bg-white rounded-3xl max-w-md w-full p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="inline-flex p-3 bg-red-100 rounded-full mb-4">
            <FaTimesCircle className="text-3xl text-red-600" />
          </div>
          <h3 className="text-2xl font-bold text-ceramic-800 mb-2">Cancel Booking</h3>
          <p className="text-ceramic-600">
            Are you sure you want to cancel this booking?
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-ceramic-700 mb-2">
              Cancellation Reason *
            </label>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-red-500 outline-none text-ceramic-700"
              placeholder="Please provide a reason for cancellation..."
              required
            />
            <p className="text-sm text-ceramic-500 mt-2">
              Note: Booking deposit may not be refundable depending on cancellation timing.
            </p>
          </div>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border-2 border-ceramic-300 text-ceramic-700 rounded-xl font-medium hover:bg-ceramic-50 transition"
              disabled={isLoading}
            >
              Keep Booking
            </button>
            <button
              type="submit"
              disabled={isLoading || !cancelReason.trim()}
              className="flex-1 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 disabled:opacity-50 transition flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Cancelling...
                </>
              ) : (
                'Confirm Cancellation'
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default CancelModal;