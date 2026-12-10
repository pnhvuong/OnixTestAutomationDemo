import { TestBrowser } from './test-browser.enum.ts';

export const browserConfigs = {
  [TestBrowser.CHROME]: {
    browserName: 'chromium',
    channel: 'chrome',
  },
  [TestBrowser.EDGE]: {
    browserName: 'chromium',
    channel: 'msedge',
  },
} as const;
