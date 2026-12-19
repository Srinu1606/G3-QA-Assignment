import { test as base } from '@playwright/test';
import { AuthClient } from '@api/auth.client';
import { BookingClient } from '@api/booking.client';
import { env } from '@config/env';

export interface ApiFixtures {
  authClient: AuthClient;
  bookingClient: BookingClient;
  authToken: string;
}

export const test = base.extend<ApiFixtures>({
  authClient: async ({ request }, use) => {
    await use(new AuthClient(request));
  },
  bookingClient: async ({ request }, use) => {
    await use(new BookingClient(request));
  },
  authToken: async ({ authClient }, use) => {
    const token = await authClient.createToken(env.apiAuth.username, env.apiAuth.password);
    await use(token);
  },
});

export { expect } from '@playwright/test';
