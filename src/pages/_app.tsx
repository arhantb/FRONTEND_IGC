import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { I18nProvider } from '@/lib/i18n';
import { AuthProvider } from '@/lib/useAuth';
import '@/styles/globals.css';
import '@/styles/tokens.css';

// Initialize MSW for mocking if enabled
if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_API_MOCK === 'true') {
	import('@/mocks/browser').then(({ worker }) => {
		worker.start({
			onUnhandledRequest: 'bypass',
		});
	});
}

export default function App({ Component, pageProps }: AppProps) {
	useEffect(() => {
		// small effect placeholder if needed in future; keeps React hook rules happy
	}, []);

	return (
		<AuthProvider>
			<I18nProvider>
				<div className="min-h-screen bg-gray-50">
					<main>
						<Component {...pageProps} />
					</main>
				</div>
			</I18nProvider>
		</AuthProvider>
	);
}

