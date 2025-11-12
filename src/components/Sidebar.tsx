import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function Sidebar() {
	const { t } = useI18n();
	return (
		<aside className="w-full md:w-64 bg-white border-r border-gray-200" aria-label="Sidebar">
			<nav className="p-4 space-y-2">
				<Link className="block px-3 py-2 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-saffron" href="/dashboard">
					{t('dashboard')}
				</Link>
				<div className="text-xs uppercase tracking-wide text-gray-500 px-3 mt-4">{t('common.agents')}</div>
				<Link className="block px-3 py-2 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-saffron" href="/agent2">
					{t('agent2.title')}
				</Link>
				<Link className="block px-3 py-2 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-saffron" href="/agent3">
					{t('agent3.title')}
				</Link>
				<Link className="block px-3 py-2 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-saffron" href="/agent4">
					{t('agent4.title')}
				</Link>
			</nav>
		</aside>
	);
}


