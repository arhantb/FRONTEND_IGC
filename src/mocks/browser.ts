import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Setup MSW service worker for browser
export const worker = setupWorker(...handlers);

// Start worker only if mocking is enabled
if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_API_MOCK === 'true') {
  worker.start({
    onUnhandledRequest: 'bypass',
  });
}
