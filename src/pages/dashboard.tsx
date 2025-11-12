import { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import KPIWidget from '../components/KPIWidget';
import AgentCard from '../components/AgentCard';
import dynamic from 'next/dynamic';
const MapView = dynamic(() => import('../components/MapView'), { ssr: false });
import useOnScrollAnime from '../lib/useOnScrollAnime';
import { fetchRecentComplaints, getAnalytics, getDashboardKpis } from '../lib/api';
import { useI18n } from '../lib/i18n';

export default function Dashboard() {
	const { t } = useI18n();
	useOnScrollAnime('.anime-on-scroll');
	const [kpis, setKpis] = useState<any>(null);
	const [trend, setTrend] = useState<any[]>([]);
	const [categories, setCategories] = useState<any[]>([]);
	const [recent, setRecent] = useState<any[]>([]);

	useEffect(() => {
		(async () => {
			const [k, a, r] = await Promise.all([
				getDashboardKpis(),
				getAnalytics({ start: new Date(Date.now() - 13 * 24 * 3600e3).toISOString().slice(0, 10), end: new Date().toISOString().slice(0, 10) }),
				fetchRecentComplaints(10)
			]);
			setKpis(k);
			setTrend(a.trend);
			setCategories(a.categories);
			setRecent(r);
		})();
	}, []);

	const trendSeries = useMemo(() => trend.map((p) => p.count), [trend]);

	return (
		<div>
			<Header />
			<div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-6">
				<Sidebar />
				<main id="main" className="space-y-6">
					<section aria-label="Key Performance Indicators" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
						<KPIWidget label={t('dashboard.kpi.total_complaints')} value={kpis?.total_24h ?? '—'} color="saffron" spark={trendSeries} />
						<KPIWidget label={t('dashboard.kpi.avg_resolution')} value={`${kpis?.avg_resolution_hours ?? '—'} h`} color="blue" spark={trendSeries.slice().reverse()} />
						<KPIWidget label={t('dashboard.kpi.verified')} value={`${kpis?.verified_percent ?? '—'}%`} color="green" spark={trendSeries.map((v:number)=>Math.max(10, v-10))} />
						<KPIWidget label={t('dashboard.kpi.co2_saved')} value={kpis?.co2_saved_kg ?? '—'} color="green" spark={trendSeries.map((v:number)=>v*0.6)} />
					</section>

					<section className="grid grid-cols-1 lg:grid-cols-3 gap-4" aria-label="Charts and widgets">
						<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm lg:col-span-2" role="region" aria-label="Complaint trend">
							<h3 className="font-semibold mb-2">Time-series Trend</h3>
							<SimpleAreaChart data={trend} />
							<DataTableSmall rows={trend} columns={['ts', 'count']} />
						</div>
						<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm" role="region" aria-label="Category breakdown">
							<h3 className="font-semibold mb-2">Category Breakdown</h3>
							<SimpleBarChart data={categories} />
							<DataTableSmall rows={categories} columns={['category', 'count']} />
						</div>
					</section>

					<section className="grid grid-cols-1 lg:grid-cols-3 gap-4" aria-label="Map and lists">
						<div className="lg:col-span-2">
							<MapView points={recent.map((r:any) => ({ id: r.complaint_id, lat: r.location.latitude, lng: r.location.longitude, label: r.category }))} />
						</div>
						<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm" role="region" aria-label="Proof verification queue">
							<h3 className="font-semibold mb-2">{t('agent3.queue')}</h3>
							<ul className="space-y-2">
								{recent.slice(0,5).map((r:any) => (
									<li key={r.complaint_id} className="flex items-center justify-between border rounded p-2">
										<div className="text-sm">
											<div className="font-medium">{r.category}</div>
											<div className="text-govMuted">#{r.complaint_id}</div>
										</div>
										<button className="px-2 py-1 rounded border border-saffron text-saffron">Review</button>
									</li>
								))}
							</ul>
						</div>
					</section>

					<section className="grid grid-cols-1 lg:grid-cols-3 gap-4" aria-label="Agent status and recent reports">
						<div className="lg:col-span-2 anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm">
							<h3 className="font-semibold mb-3">{t('dashboard.recent_reports')}</h3>
							<div className="overflow-auto">
								<table className="min-w-full text-sm">
									<thead>
										<tr className="text-left text-gray-600">
											<th className="py-2 pr-4">ID</th>
											<th className="py-2 pr-4">Category</th>
											<th className="py-2 pr-4">Ward</th>
											<th className="py-2 pr-4">Priority</th>
											<th className="py-2 pr-4">Status</th>
										</tr>
									</thead>
									<tbody>
										{recent.map((r:any) => (
											<tr key={r.complaint_id} className="border-t">
												<td className="py-2 pr-4">{r.complaint_id}</td>
												<td className="py-2 pr-4">{r.category}</td>
												<td className="py-2 pr-4">{r.ward || '-'}</td>
												<td className="py-2 pr-4">{r.priority_score}</td>
												<td className="py-2 pr-4">{r.status}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</div>
						<div className="space-y-3">
							<AgentCard title="Agent 2: Allocation" status="OK" counts={{ queued: 4, processing: 1, done: 42 }} lastRun="5 min ago" />
							<AgentCard title="Agent 3: Verification" status="WARNING" counts={{ queued: 9, processing: 2, done: 120 }} lastRun="12 min ago" />
							<AgentCard title="Agent 4: Analytics" status="OK" counts={{ queued: 0, processing: 0, done: 18 }} lastRun="2 min ago" />
						</div>
					</section>
				</main>
			</div>
		</div>
	);
}

function SimpleAreaChart({ data }: { data: { ts: string; count: number }[] }) {
	if (!data || data.length === 0) return <div className="text-sm text-govMuted">No data</div>;
	const max = Math.max(...data.map((d) => d.count), 1);
	const points = data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - (d.count / max) * 90 - 5}`).join(' ');
	return (
		<svg className="w-full h-40" viewBox="0 0 100 100" role="img" aria-label="Trend chart">
			<polyline points={points} fill="none" stroke="#1a4f8a" strokeWidth="2" />
		</svg>
	);
}

function SimpleBarChart({ data }: { data: { category: string; count: number }[] }) {
	if (!data || data.length === 0) return <div className="text-sm text-govMuted">No data</div>;
	const max = Math.max(...data.map((d) => d.count), 1);
	return (
		<div className="grid grid-cols-5 gap-2 items-end h-40">
			{data.map((d) => (
				<div key={d.category} className="flex flex-col items-center">
					<div
						className="w-6 rounded-t"
						style={{ height: `${(d.count / max) * 100}%`, backgroundColor: '#FF9933' }}
						aria-label={`${d.category} ${d.count}`}
						role="img"
					/>
					<div className="text-xs mt-1">{d.category}</div>
				</div>
			))}
		</div>
	);
}

function DataTableSmall({ rows, columns }: { rows: any[]; columns: string[] }) {
	return (
		<div className="mt-3 overflow-auto">
			<table className="min-w-full text-xs">
				<thead>
					<tr className="text-left text-gray-600">
						{columns.map((c) => <th key={c} className="py-1 pr-4">{c}</th>)}
					</tr>
				</thead>
				<tbody>
					{rows.map((r, idx) => (
						<tr key={idx} className="border-t">
							{columns.map((c) => <td key={c} className="py-1 pr-4">{String(r[c])}</td>)}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}


