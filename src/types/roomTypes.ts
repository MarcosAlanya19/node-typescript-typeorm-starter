export interface IRoom {
  id: number;
  type: string;
  capacity: number;
  pricePerNight: number;
}

export interface IBooking {
  id: number;
  roomId: number;
  checkIn: string;
  checkOut: string;
}

export interface IAvailableResponse {
  availableRooms: {
    roomId: number;
    type: string;
    capacity: number;
    pricePerNight: number;
    totalPrice: number;
    nights: number;
  }[];
  checkIn: string;
  checkOut: string;
}
