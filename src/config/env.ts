import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export type EnvironmentName = 'dev' | 'staging' | 'prod';

export interface EnvironmentConfig {
  name: EnvironmentName;
  uiBaseUrl: string;
  apiBaseUrl: string;
  credentials: {
    standardUser: string;
    lockedUser: string;
    problemUser: string;
    password: string;
  };
  apiAuth: {
    username: string;
    password: string;
  };
}

const ENV_DEFAULTS: Record<EnvironmentName, { uiBaseUrl: string; apiBaseUrl: string }> = {
  dev: {
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://restful-booker.herokuapp.com',
  },
  staging: {
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://restful-booker.herokuapp.com',
  },
  prod: {
    uiBaseUrl: 'https://www.saucedemo.com',
    apiBaseUrl: 'https://restful-booker.herokuapp.com',
  },
};

function resolveEnvironmentName(): EnvironmentName {
  const raw = (process.env.TEST_ENV || 'staging').toLowerCase();
  if (raw === 'dev' || raw === 'staging' || raw === 'prod') {
    return raw;
  }
  throw new Error(`Unsupported TEST_ENV "${raw}". Expected one of: dev, staging, prod.`);
}

const envName = resolveEnvironmentName();
const defaults = ENV_DEFAULTS[envName];

export const env: EnvironmentConfig = {
  name: envName,
  uiBaseUrl: process.env.UI_BASE_URL || defaults.uiBaseUrl,
  apiBaseUrl: process.env.API_BASE_URL || defaults.apiBaseUrl,
  credentials: {
    standardUser: process.env.SAUCE_STANDARD_USER || 'standard_user',
    lockedUser: process.env.SAUCE_LOCKED_USER || 'locked_out_user',
    problemUser: process.env.SAUCE_PROBLEM_USER || 'problem_user',
    password: process.env.SAUCE_PASSWORD || 'secret_sauce',
  },
  apiAuth: {
    username: process.env.BOOKER_USERNAME || 'admin',
    password: process.env.BOOKER_PASSWORD || 'password123',
  },
};
