import dayjs from 'dayjs';
import { IRoomAvailabilitySchema } from '../schemas/roomSchema';
import { bookings, rooms } from '../mockups';
import { IAvailableResponse } from '../types/roomTypes';

export const getRoomAvailabilityWithFilters = ({ params }: { params: IRoomAvailabilitySchema }): IAvailableResponse => {
  const { checkIn, checkOut, guests } = params;

  const checkInDate = dayjs(checkIn);
  const checkOutDate = dayjs(checkOut);

  const totalNights = checkOutDate.diff(checkInDate, 'day');

  const candidateRooms = rooms.filter((room) => room.capacity >= guests);

  const available = candidateRooms
    .filter((room) => {
      const roomBookings = bookings.filter((booking) => booking.roomId === room.id);
      const hasOverlap = roomBookings.some((booking) => {
        const bookingIn = dayjs(booking.checkIn);
        const bookingOut = dayjs(booking.checkOut);
        return checkInDate.isBefore(bookingOut) && checkOutDate.isAfter(bookingIn);
      });
      return !hasOverlap;
    })
    .sort((a, b) => a.pricePerNight - b.pricePerNight);

  return {
    availableRooms: available.map((room) => ({
      roomId: room.id,
      type: room.type,
      capacity: room.capacity,
      pricePerNight: room.pricePerNight,
      totalPrice: room.pricePerNight * totalNights,
      nights: totalNights,
    })),
    checkIn,
    checkOut,
  };
};
