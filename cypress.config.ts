import { defineConfig } from 'cypress'

export default defineConfig({
  fixturesFolder: 'tests/e2e/fixtures',
  screenshotsFolder: 'tests/e2e/screenshots',
  videosFolder: 'tests/e2e/videos',
  video: true,
  e2e: {
    baseUrl: 'http://localhost:3000',
    specPattern: 'tests/e2e/integration/**/*_spec.ts',
    supportFile: 'tests/e2e/support/index.ts',
  },
  component: {
    devServer: { framework: 'vue', bundler: 'vite' },
    specPattern: 'src/**/*.spec.ts',
    supportFile: false,
  },
})
