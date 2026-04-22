import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['playwright-qase-reporter',
      {
        testops: {
          api: {
            token: process.env.QASE_API_KEY,
          },
          project: process.env.PROJECT_ID,
          uploadAttachments: true,
          run: {
            complete: true,
          },
        },
        mode: 'testops',
      }
    ]
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'on',
    video: 'on',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
