import zod from 'zod';

export const createBookingSchema = zod
  .object({
    roomId: zod.number(),
    guestName: zod.string(),
    guestEmail: zod.string().email(),
    checkIn: zod.coerce.date(),
    checkOut: zod.coerce.date(),
    guests: zod.number().int().min(1),
  })
  .refine((data) => data.checkIn < data.checkOut, { message: 'checkIn debe ser menor a checkOut', path: ['checkIn'] });

export type ICreateBookingSchema = zod.infer<typeof createBookingSchema>;
