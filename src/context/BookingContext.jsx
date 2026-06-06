import { createContext, useContext, useMemo, useState } from 'react';
import { defaultSlots, initialBookings, services as seedServices } from '../data/salonData.js';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(initialBookings);
  const [services, setServices] = useState(seedServices);
  const [workingHours, setWorkingHours] = useState({
    open: '10:00',
    close: '20:00',
    slots: defaultSlots
  });

  const occupiedSlots = (date) =>
    bookings
      .filter((booking) => booking.date === date && ['Pending', 'Approved'].includes(booking.status))
      .map((booking) => booking.time);

  const isSlotOccupied = (date, time) => occupiedSlots(date).includes(time);

  const createBooking = ({ date, time, serviceId, customer }) => {
    if (isSlotOccupied(date, time)) {
      return { ok: false, message: 'That time has just been reserved. Please choose another slot.' };
    }

    const service = services.find((item) => item.id === serviceId);
    const booking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      date,
      time,
      serviceId,
      serviceName: service?.name ?? 'Salon Service',
      customer,
      status: 'Pending',
      createdAt: new Date().toISOString().slice(0, 10)
    };

    setBookings((current) => [booking, ...current]);
    return { ok: true, booking };
  };

  const updateBookingStatus = (id, status) => {
    setBookings((current) => current.map((booking) => (booking.id === id ? { ...booking, status } : booking)));
  };

  const updateService = (id, updates) => {
    setServices((current) => current.map((service) => (service.id === id ? { ...service, ...updates } : service)));
  };

  const metrics = useMemo(() => {
    const approved = bookings.filter((booking) => booking.status === 'Approved').length;
    const pending = bookings.filter((booking) => booking.status === 'Pending').length;
    const daily = bookings.filter((booking) => booking.date === '2026-06-08').length;
    const revenue = bookings.reduce((sum, booking) => {
      const service = services.find((item) => item.id === booking.serviceId);
      return booking.status !== 'Rejected' ? sum + (service?.price ?? 0) : sum;
    }, 0);

    return {
      daily,
      weekly: bookings.length,
      monthly: bookings.length + 18,
      approved,
      pending,
      revenue
    };
  }, [bookings, services]);

  return (
    <BookingContext.Provider
      value={{
        bookings,
        services,
        workingHours,
        setWorkingHours,
        occupiedSlots,
        isSlotOccupied,
        createBooking,
        updateBookingStatus,
        updateService,
        metrics
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}
