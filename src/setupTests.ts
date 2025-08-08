import '@testing-library/jest-dom';

// Mock import.meta
Object.defineProperty(globalThis, 'import', {
  value: {
    meta: {
      env: {
        VITE_APP_TITLE: 'React App',
        VITE_APP_VERSION: '1.0.0',
        DEV: true,
        PROD: false,
      },
    },
  },
  writable: true,
});
