import express from 'express';
import { getRoomAvailability } from '../controllers/roomsController';
import { validate } from '../middlewares/validate';
import { roomAvailabilitySchema } from '../schemas/roomSchema';
import { asyncHandler } from '../utils/asyncHandler';

const router = express.Router();

router.get('/availability', validate({ query: roomAvailabilitySchema }), asyncHandler(getRoomAvailability));

export default router;
