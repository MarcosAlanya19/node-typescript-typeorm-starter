import zod from 'zod';

export const roomAvailabilitySchema = zod
  .object({
    checkIn: zod.string().date(),
    checkOut: zod.string().date(),
    guests: zod.coerce.number().int().positive(),
  })
  .refine((data) => data.checkIn < data.checkOut, { message: 'checkIn debe ser menor a checkOut', path: ['checkIn'] });

export type IRoomAvailabilitySchema = zod.infer<typeof roomAvailabilitySchema>;
