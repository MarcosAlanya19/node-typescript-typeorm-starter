import { Request, Response } from 'express';
import { IRoomAvailabilitySchema } from '../schemas/roomSchema';
import { getRoomAvailabilityWithFilters } from '../services/roomService';

export const getRoomAvailability = (req: Request, res: Response) => {
  const params = req.query as unknown as IRoomAvailabilitySchema;
  const response = getRoomAvailabilityWithFilters({ params });

  return res.status(200).send(response);
};
