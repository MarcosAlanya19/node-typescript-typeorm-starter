import { IBooking, IRoom } from '../types/roomTypes';

export const rooms: IRoom[] = [
  { id: 1, type: 'single', capacity: 1, pricePerNight: 50 },
  { id: 2, type: 'double', capacity: 2, pricePerNight: 80 },
  { id: 3, type: 'suite', capacity: 4, pricePerNight: 150 },
  { id: 4, type: 'double', capacity: 2, pricePerNight: 80 },
];

export const bookings: IBooking[] = [
  { id: 1, roomId: 2, checkIn: '2024-12-01', checkOut: '2024-12-05' },
  { id: 2, roomId: 3, checkIn: '2024-12-03', checkOut: '2024-12-07' },
];
