import { APIRequestContext, APIResponse } from '@playwright/test';
import { BookingPayload } from '@utils/types';

/**
 * API client for Restful-Booker booking endpoints (/booking).
 */
export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  private jsonHeaders(token?: string): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (token) {
      headers.Cookie = `token=${token}`;
    }
    return headers;
  }

  async listBookingIds(params?: Record<string, string>): Promise<APIResponse> {
    return this.request.get('/booking', { params });
  }

  async createBooking(payload: BookingPayload | Record<string, unknown>): Promise<APIResponse> {
    return this.request.post('/booking', {
      data: payload,
      headers: this.jsonHeaders(),
    });
  }

  async getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`/booking/${bookingId}`, {
      headers: { Accept: 'application/json' },
    });
  }

  async updateBooking(
    bookingId: number,
    payload: BookingPayload | Record<string, unknown>,
    token?: string,
  ): Promise<APIResponse> {
    return this.request.put(`/booking/${bookingId}`, {
      data: payload,
      headers: this.jsonHeaders(token),
    });
  }

  async partialUpdateBooking(
    bookingId: number,
    patch: Partial<BookingPayload> | Record<string, unknown>,
    token?: string,
  ): Promise<APIResponse> {
    return this.request.patch(`/booking/${bookingId}`, {
      data: patch,
      headers: this.jsonHeaders(token),
    });
  }

  async deleteBooking(bookingId: number, token?: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${bookingId}`, {
      headers: this.jsonHeaders(token),
    });
  }
}
