import dayjs from 'dayjs';
import { bookings, rooms } from '../mockups';
import { ICreateBookingSchema } from '../schemas/bookingSchema';
import { ICreateBookingResponse } from '../types/bookingTypes';
import { ValidationError } from '../errors/AppError';

export const createBooking = (booking: ICreateBookingSchema): ICreateBookingResponse => {
  const { checkIn, checkOut, guests, guestName, guestEmail, roomId } = booking;

  if (!rooms.find((room) => room.id === roomId)) {
    throw new ValidationError(`Room with id ${roomId} not found`);
  }

  if (rooms.filter((room) => room.capacity >= guests).length === 0) {
    throw new ValidationError(`Room with id ${roomId} capacity is not enough`);
  }

  return {
    bookingId: bookings.length + 1,
    roomId,
    guestName,
    guestEmail,
    checkIn,
    checkOut,
    nights: dayjs(checkOut).diff(dayjs(checkIn), 'day'),
    status: 'confirmed',
    createdAt: dayjs().toDate(),
  };
};
