import { env } from '@config/env';
import { expect, test } from '@fixtures/api.fixture';

test.describe('Restful-Booker Auth API @api', () => {
  test('@smoke POST /auth generates a token for valid credentials', async ({ authClient }) => {
    const response = await authClient.createTokenRaw(env.apiAuth.username, env.apiAuth.password);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as { token?: string };
    expect(body.token).toBeTruthy();
    expect(typeof body.token).toBe('string');
  });

  test('@regression POST /auth rejects invalid credentials without issuing a token', async ({ authClient }) => {
    const response = await authClient.createTokenRaw('invalid_user', 'wrong_pass');
    // Note: Restful-Booker returns HTTP 200 with { reason: 'Bad credentials' } instead of 401.
    expect(response.status()).toBe(200);

    const body = (await response.json()) as { token?: string; reason?: string };
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });
});
