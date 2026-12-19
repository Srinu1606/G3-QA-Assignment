import { APIRequestContext, APIResponse } from '@playwright/test';
import { AuthTokenResponse } from '@utils/types';

/**
 * API client for Restful-Booker authentication (/auth).
 */
export class AuthClient {
  constructor(private readonly request: APIRequestContext) {}

  async createTokenRaw(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', {
      data: { username, password },
      headers: { 'Content-Type': 'application/json' },
    });
  }

  async createToken(username: string, password: string): Promise<string> {
    const response = await this.createTokenRaw(username, password);
    if (!response.ok()) {
      throw new Error(`Failed to create auth token: HTTP ${response.status()}`);
    }
    const body = (await response.json()) as AuthTokenResponse;
    if (!body.token) {
      throw new Error(`Auth succeeded without token: ${JSON.stringify(body)}`);
    }
    return body.token;
  }
}
