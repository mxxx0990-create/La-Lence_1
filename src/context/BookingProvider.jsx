import { createContext, useContext, useState, useEffect } from "react";

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState({});
  const MAX_BOOKINGS_PER_HOUR = 10;

  useEffect(() => {
    const stored = localStorage.getItem("bookings");
    if (stored) setBookings(JSON.parse(stored));
  }, []);

  const bookSlot = (dateStr, timeStr) => {
    setBookings((prev) => {
      const day = prev[dateStr] || {};
      const currentCount = day[timeStr] || 0;

      if (currentCount >= MAX_BOOKINGS_PER_HOUR) return prev;

      const newBookings = {
        ...prev,
        [dateStr]: {
          ...day,
          [timeStr]: currentCount + 1,
        },
      };

      localStorage.setItem("bookings", JSON.stringify(newBookings));
      return newBookings;
    });
  };

  const isSlotAvailable = (dateStr, timeStr) => {
    const day = bookings[dateStr] || {};
    return (day[timeStr] || 0) < MAX_BOOKINGS_PER_HOUR;
  };

  return (
    <BookingContext.Provider value={{ bookings, bookSlot, isSlotAvailable }}>
      {children}
    </BookingContext.Provider>
  );
};