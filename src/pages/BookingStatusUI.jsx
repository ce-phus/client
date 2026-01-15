import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaFilter,
  FaSync,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";

import {
  BookingCard,
  BookingDetailsModal,
  CancelModal,
  EmptyState,
  RescheduleModal,
  SearchSection,
} from "../components";

import {
  fetchBookingHistory,
  clearBookingData,
} from "../actions/bookingActions";

const BookingStatusUI = () => {
  const dispatch = useDispatch();
  const { bookingHistory, loading, error } = useSelector(
    (state) => state.bookings
  );

  /* ----------------------------- UI STATE ----------------------------- */
  const [searchMode, setSearchMode] = useState("phone");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  /* ------------------------- DATA NORMALIZATION ------------------------ */
  const bookingsArray = Array.isArray(bookingHistory)
    ? bookingHistory
    : [];

  const noResultsMessage =
    !Array.isArray(bookingHistory) && bookingHistory?.message
      ? bookingHistory.message
      : null;

  const filteredBookings = bookingsArray.filter((booking) => {
    if (filterStatus === "all") return true;
    if (filterStatus === "upcoming")
      return ["confirmed", "pending"].includes(
        booking.payment_status
      );
    if (filterStatus === "completed")
      return booking.payment_status === "completed";
    if (filterStatus === "cancelled")
      return booking.payment_status === "cancelled";
    return true;
  });

  /* ---------------------------- HANDLERS ------------------------------- */
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast.error("Please enter search details");
      return;
    }
    dispatch(fetchBookingHistory(searchQuery, searchMode));
  };

  const handleRefresh = () => {
    if (!searchQuery) {
      toast.info("Enter search details first");
      return;
    }
    dispatch(fetchBookingHistory(searchQuery, searchMode));
  };

  const handleSelectBooking = (booking) => {
    setSelectedBooking(booking);
    setShowDetails(true);
  };

  /* ----------------------------- EFFECTS ------------------------------- */
  useEffect(() => {
    return () => {
      dispatch(clearBookingData());
    };
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Failed to load bookings");
    }
  }, [error]);

  /* ------------------------------ RENDER ------------------------------- */
  return (
    <div className="min-h-screen bg-gradient-to-b from-ceramic-50 to-white mt-20">
      <div className="container mx-auto px-4 py-12">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="p-4 bg-gradient-to-r from-ceramic-600 to-ceramic-700 rounded-2xl shadow-lg">
              <FaClipboardList className="text-3xl text-ceramic-400" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-ceramic-800">
                Your Booking History
              </h1>
              <p className="text-ceramic-600 mt-2">
                Track and manage your ceramic experiences
              </p>
            </div>
          </div>
        </motion.div>

        {/* SEARCH */}
        <SearchSection
          searchMode={searchMode}
          setSearchMode={setSearchMode}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={handleSearch}
          isLoading={loading}
        />

        {/* FILTER BAR */}
        {bookingsArray.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-ceramic-800">
                {filteredBookings.length} Booking
                {filteredBookings.length !== 1 && "s"} Found
              </h2>

              <div className="flex items-center gap-2">
                <FaFilter className="text-ceramic-600" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border rounded-lg"
                >
                  <option value="all">All</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleRefresh}
              disabled={loading}
              className="flex items-center gap-2 text-ceramic-600"
            >
              <FaSync className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        )}

        {/* STATES */}
        {loading && <EmptyState type="loading" />}
        {!loading && error && <EmptyState type="error" message={error} />}

        {!loading && !error && noResultsMessage && (
          <div className="text-center py-12 bg-white rounded-2xl shadow">
            <FaExclamationTriangle className="text-5xl text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              No Bookings Found
            </h3>
            <p>{noResultsMessage}</p>
          </div>
        )}

        {!loading && !error && !noResultsMessage && bookingsArray.length === 0 && (
          <EmptyState type="empty" searchQuery={searchQuery} />
        )}

        {!loading && !error && filteredBookings.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredBookings.map((booking, index) => (
              <BookingCard
                key={booking.id || booking.booking_reference}
                booking={booking}
                index={index}
                onSelect={() => handleSelectBooking(booking)}
                onReschedule={() => {
                  setSelectedBooking(booking);
                  setShowDetails(false);
                  setShowCancelModal(false);
                  setShowRescheduleModal(true);
                }}
                onCancel={() => {
                  setSelectedBooking(booking);
                  setShowDetails(false);
                  setShowRescheduleModal(false);
                  setShowCancelModal(true);
                }}
              />
            ))}
          </div>
        )}

        {!loading &&
          !error &&
          bookingsArray.length > 0 &&
          filteredBookings.length === 0 && (
            <EmptyState message="No bookings match your filter." />
          )}
      </div>

      {/* MODALS */}
      {selectedBooking && (
        <>
          <BookingDetailsModal
            isOpen={showDetails}
            onClose={() => setShowDetails(false)}
            booking={selectedBooking}
            onReschedule={() => {
              setShowDetails(false);
              setShowRescheduleModal(true);
            }}
            onCancel={() => {
              setShowDetails(false);
              setShowCancelModal(true);
            }}
          />

          <RescheduleModal
            isOpen={showRescheduleModal}
            onClose={() => setShowRescheduleModal(false)}
            booking={selectedBooking}
            onSuccess={() => {
              setShowRescheduleModal(false);
              handleRefresh();
            }}
          />

          <CancelModal
            isOpen={showCancelModal}
            onClose={() => setShowCancelModal(false)}
            booking={selectedBooking}
            onSuccess={() => {
              setShowCancelModal(false);
              handleRefresh();
            }}
          />
        </>
      )}
    </div>
  );
};

export default BookingStatusUI;
