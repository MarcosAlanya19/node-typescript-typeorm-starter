export interface ICreateBookingResponse {
  bookingId: number;
  checkIn: Date;
  checkOut: Date;
  guestName: string;
  nights: number;
  status: string;
  guestEmail: string;
  roomId: number;
  createdAt: Date;
}
