export const filterAvailableSlots = (slots, requiresWheel) => {
  return slots.filter(slot => {
    const [hour, minute] = slot.start_time.split(':').map(Number);

    // Exclude lunch hour completely (13:00 start time)
    if (hour === 13) {
      return false;
    }

    // For wheel packages: only allow sharp hours (minutes = 00)
    if (requiresWheel && minute !== 0) {
      return false;
    }

    // All other slots are allowed
    return true;
  });
};