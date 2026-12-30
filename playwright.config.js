// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { TIMEOUT } from 'node:dns';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 20000, // Playwright have default explicitely 30 secs for each test action to perform , if that is the perform within 
  // 30 secs then test will perform. We can override the timeout as per our choices like timeout:40000
 
  expect:{
  timeout:5000, // this timeout is given for assertion
  },

  reporter : 'html',

  use:{
   browserName: 'chromium',
   headless:false
  },

 
});

module.exports = config

