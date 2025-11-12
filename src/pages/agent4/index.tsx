import { useEffect, useMemo, useState } from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import { getAnalytics } from '../../lib/api';
import useOnScrollAnime from '../../lib/useOnScrollAnime';
import { useI18n } from '../../lib/i18n';

export default function Agent4Page() {
	const { t } = useI18n();
	useOnScrollAnime('.anime-on-scroll');
	const [range, setRange] = useState<'7d' | '30d'>('7d');
	const [data, setData] = useState<{ trend: any[]; categories: any[] }>({ trend: [], categories: [] });

	useEffect(() => {
		const end = new Date();
		const start = new Date(end.getTime() - (range === '7d' ? 6 : 29) * 24 * 3600e3);
		(async () => {
			const res = await getAnalytics({ start: start.toISOString().slice(0,10), end: end.toISOString().slice(0,10) });
			setData(res);
		})();
	}, [range]);

	const csv = useMemo(() => {
		const rows = [['date','count'], ...data.trend.map((d:any)=>[d.ts, d.count])];
		return rows.map(r => r.join(',')).join('\n');
	}, [data]);

	function download(content: string, filename: string, type = 'text/csv') {
		const blob = new Blob([content], { type });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url; a.download = filename; a.click();
		URL.revokeObjectURL(url);
	}

	function explainInsight() {
		alert('Insight: Complaints peak mid-week; consider adjusting deployment for Wednesday–Thursday. (LLM placeholder)');
	}

	return (
		<div>
			<Header />
			<div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-6">
				<Sidebar />
				<main id="main" className="space-y-6">
					<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm">
						<h1 className="font-semibold text-lg">Agent 4: Analytics & Insights</h1>
						<div className="mt-3 flex flex-wrap items-center gap-2">
							<div className="inline-flex border rounded overflow-hidden">
								<button className={`px-3 py-2 ${range==='7d'?'bg-govBlue text-white':''}`} onClick={()=>setRange('7d')}>Last 7 days</button>
								<button className={`px-3 py-2 ${range==='30d'?'bg-govBlue text-white':''}`} onClick={()=>setRange('30d')}>Last month</button>
							</div>
							<button className="px-3 py-2 rounded border border-saffron text-saffron" onClick={()=>download(csv, 'trend.csv')}>Export CSV</button>
							<button className="px-3 py-2 rounded border" onClick={()=>download(JSON.stringify(data), 'analytics.json', 'application/json')}>Export JSON</button>
							<button className="px-3 py-2 rounded border border-tricolorGreen text-white" style={{ backgroundColor: '#138808' }} onClick={explainInsight}>Explain insight</button>
						</div>
					</div>

					<section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
						<div className="lg:col-span-2 anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm" role="region" aria-label="Time-series chart">
							<h3 className="font-semibold mb-2">Time-series</h3>
							<SimpleAreaChart data={data.trend} />
						</div>
						<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm" role="region" aria-label="Category distribution chart">
							<h3 className="font-semibold mb-2">Category distribution</h3>
							<SimpleBarChart data={data.categories} />
						</div>
					</section>

					<section className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm" role="region" aria-label="Ward leaderboard">
						<h3 className="font-semibold mb-2">Ward leaderboard</h3>
						<div className="overflow-auto">
							<table className="min-w-full text-sm">
								<thead>
									<tr className="text-left text-gray-600">
										<th className="py-2 pr-4">Ward</th>
										<th className="py-2 pr-4">Complaints</th>
									</tr>
								</thead>
								<tbody>
									{data.categories.map((c:any, i:number) => (
										<tr key={i} className="border-t">
											<td className="py-2 pr-4">Ward-{i+1}</td>
											<td className="py-2 pr-4">{c.count}</td>
										</tr>
									))}
								</tbody>
							</table>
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


