import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Onix API Test Report',
  output: 'allure-report/api',
  historyPath: './allure-history/api.jsonl',
  appendHistory: true,
  historyLimit: 20,
});
