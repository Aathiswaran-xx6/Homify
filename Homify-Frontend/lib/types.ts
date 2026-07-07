export type Role = "USER" | "OWNER";

export interface TokenClaims {
  sub: string;
  role: Role;
  exp?: number;
  iat?: number;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: Role;
}

export interface Property {
  id: number;
  title: string;
  description: string;
  location: string;
  pricePerDay: number;
  ownerId: number;
  available: boolean;
}

export interface PropertyPayload {
  title: string;
  description: string;
  location: string;
  pricePerDay: number;
  available: boolean;
}

export interface Booking {
  guestName?: string;
  guestPhone?: string;
  totalPrice?: number;
  bookingId: number;
  userId: number;
  propertyId: number;
  checkInDate: string;
  checkOutDate: string;
  status: string;
  createdAt: string;
}


export interface BookingPayload {
  propertyId: number;
  guestName: string;
  guestPhone: string;
  checkInDate: string;
  checkOutDate: string;
}
