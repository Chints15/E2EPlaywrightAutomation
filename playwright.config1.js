
// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
  // to retry flaky tests
  workers:3,
    // Maximum time one test can run
    timeout: 30 * 1000,
        // Browser and action configurations
    projects: 
    [
        {
          name: 'safari',
         use: {
          browserName: 'webkit',
          headless: false,
          actionTimeout: 10 * 1000,
           navigationTimeout: 30 * 1000,
              }
        },
         {
         name: 'chrome',
         use: {
            browserName: 'chromium',
            headless: false,
            actionTimeout: 10 * 1000,
            navigationTimeout: 30 * 1000,
        //   viewport : {width:720, height:720},

       //for ssl certificate and proceeding through advance
            ignoreHTTPSErrors: true,
      //google wants to know ur location pop up
            permissions: ['geolocation'],
      //record video only on failure
            video: 'retain-on-failure',
      //to allow generating traces
            trace: 'on'
              }
          }    
    ],

    // Assertion timeout
    expect: {
        timeout: 7000
    },

    reporter: 'html',
});
