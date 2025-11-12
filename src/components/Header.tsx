import React from 'react';
import Link from 'next/link';
import GovBadge from './GovBadge';
import { useI18n } from '@/lib/i18n';

export default function Header() {
	const { language, setLanguage, t } = useI18n();

	return (
		<header className="w-full bg-white shadow-md border-b-4 border-saffron">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					<div className="flex items-center gap-4">
						<Link href="/" className="flex items-center space-x-3">
							<GovBadge city="Your City" />
							<div>
								<h1 className="text-lg font-bold text-gray-900">{t('app.title')}</h1>
								<p className="text-xs text-gray-600">{t('app.subtitle')}</p>
							</div>
						</Link>

						<nav aria-label="Primary" className="hidden md:flex gap-6">
							<Link href="/dashboard" className="hover:underline focus:outline-none focus:ring-2 focus:ring-saffron rounded">
								{t('dashboard')}
							</Link>
							<Link href="/my-reports" className="hover:underline focus:outline-none focus:ring-2 focus:ring-saffron rounded">
								{t('my_reports.title')}
							</Link>
							<Link href="/admin" className="hover:underline focus:outline-none focus:ring-2 focus:ring-saffron rounded">
								{t('admin.users')}
							</Link>
						</nav>
					</div>

					<div className="flex items-center space-x-4">
						<nav className="hidden sm:flex items-center space-x-4">
							<Link href="/my-reports" className="text-sm font-medium text-gray-700 hover:text-saffron transition-colors focus:outline-none focus:ring-2 focus:ring-saffron rounded px-2 py-1">
								{t('my_reports.title')}
							</Link>
						</nav>

						<label htmlFor="lang" className="sr-only">Language</label>
						<select
							id="lang"
							value={language}
							onChange={(e) => setLanguage(e.target.value as any)}
							className="text-sm px-2 py-1 rounded border border-gray-300"
							aria-label="Language selector"
						>
							<option value="en">English</option>
							<option value="hi">हिन्दी</option>
							<option value="mr">मराठी</option>
						</select>
					</div>
				</div>
			</div>

			<div className="h-1 bg-saffron" />
			<div className="h-1 bg-white" />
			<div className="h-1" style={{ backgroundColor: '#138808' }} />
		</header>
	);
}

