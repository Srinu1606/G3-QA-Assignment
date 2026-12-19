export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

export interface CreatedBookingResponse {
  bookingid: number;
  booking: BookingPayload;
}

export interface AuthTokenResponse {
  token?: string;
  reason?: string;
}

export interface CheckoutCustomer {
  caseName: string;
  firstName: string;
  lastName: string;
  postalCode: string;
  expectedError?: string;
}
