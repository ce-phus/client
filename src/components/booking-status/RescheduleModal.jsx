import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { toast } from 'react-hot-toast';
import { rescheduleBooking } from '../../actions/bookingActions';
const RescheduleModal = ({ isOpen, onClose, booking, onSuccess }) => {
  const dispatch = useDispatch();
  const [rescheduleData, setRescheduleData] = useState({
    new_date: '',
    new_time: '',
    reason: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!rescheduleData.new_date || !rescheduleData.new_time) {
      toast.error('Please select new date and time');
      return;
    }

    setIsLoading(true);
    try {
      await dispatch(rescheduleBooking(
        booking.id,
        rescheduleData.new_date,
        rescheduleData.new_time
      ));
      
      toast.success('Booking rescheduled successfully!');
      onSuccess();
    } catch (error) {
      toast.error(error.message || 'Failed to reschedule booking');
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
        <h3 className="text-2xl font-bold text-ceramic-800 mb-6">Reschedule Booking</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-ceramic-700 mb-2">
              New Date *
            </label>
            <input
              type="date"
              value={rescheduleData.new_date}
              onChange={(e) => setRescheduleData(prev => ({ ...prev, new_date: e.target.value }))}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 outline-none text-ceramic-700"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-ceramic-700 mb-2">
              New Time *
            </label>
            <input
              type="time"
              value={rescheduleData.new_time}
              onChange={(e) => setRescheduleData(prev => ({ ...prev, new_time: e.target.value }))}
              className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 outline-none text-ceramic-700"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-ceramic-700 mb-2">
              Reason (Optional)
            </label>
            <textarea
              value={rescheduleData.reason}
              onChange={(e) => setRescheduleData(prev => ({ ...prev, reason: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 border-2 border-ceramic-300 rounded-xl focus:border-ceramic-500 outline-none text-ceramic-700"
              placeholder="Why are you rescheduling?"
            />
          </div>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border-2 border-ceramic-300 text-ceramic-700 rounded-xl font-medium hover:bg-ceramic-50 transition"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !rescheduleData.new_date || !rescheduleData.new_time}
              className="flex-1 py-3 bg-gradient-to-r from-ceramic-600 to-ceramic-700 text-ceramic-50 rounded-xl font-medium hover:opacity-90 disabled:opacity-50 transition flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Rescheduling...
                </>
              ) : (
                'Confirm Reschedule'
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default RescheduleModal;