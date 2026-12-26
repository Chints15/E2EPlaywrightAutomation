// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: "**/*.spec.js",
  //Max time one test can run for
  timeout: 30 * 1000,
  use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    browserName: 'chromium',
    headless: true
  },
  expect: {
    
    timeout: 7000
  },
  reporter: 'html',

    
  

});

