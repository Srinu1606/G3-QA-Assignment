import { BookingPayload } from '@utils/types';

/**
 * Generates an isolated, unique booking payload per test so parallel runs never collide.
 */
export function buildUniqueBooking(overrides: Partial<BookingPayload> = {}): BookingPayload {
  const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 100_000)}`;
  return {
    firstname: `QA_${uniqueSuffix}`,
    lastname: 'Assessment',
    totalprice: 250,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-12-20',
      checkout: '2026-12-25',
    },
    additionalneeds: 'Late checkout',
    ...overrides,
  };
}
