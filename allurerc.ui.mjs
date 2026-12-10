import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Onix Web Test Report',
  output: './allure-report/ui',
  historyPath: './allure-history/ui.jsonl',
  appendHistory: true,
  historyLimit: 20,
});
