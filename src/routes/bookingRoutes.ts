import express from 'express';
import { createBookingController } from '../controllers/bookingsController';
import { validate } from '../middlewares/validate';
import { createBookingSchema } from '../schemas/bookingSchema';
import { asyncHandler } from '../utils/asyncHandler';

const router = express.Router();

router.post('/', validate({ body: createBookingSchema }), asyncHandler(createBookingController));

export default router;
