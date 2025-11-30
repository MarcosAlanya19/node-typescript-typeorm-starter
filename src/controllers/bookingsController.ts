import { Request, Response } from 'express';
import { ICreateBookingSchema } from '../schemas/bookingSchema';
import { createBooking } from '../services/bookingService';

export const createBookingController = async (req: Request, res: Response) => {
  const booking = createBooking(req.body as ICreateBookingSchema);
  res.status(201).json(booking);
};
