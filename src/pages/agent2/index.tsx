import { useEffect, useMemo, useState } from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import { fetchAgent2Assignments, reoptimizeAssignments, Agent2Assignment } from '../../lib/api';
import useOnScrollAnime from '../../lib/useOnScrollAnime';
import { useI18n } from '../../lib/i18n';

export default function Agent2Page() {
	const { t } = useI18n();
	useOnScrollAnime('.anime-on-scroll');
	const [assignments, setAssignments] = useState<Agent2Assignment[]>([]);
	const [filters, setFilters] = useState<{ ward?: string; vehicle_type?: string; date?: string }>({});
	const [confirmOpen, setConfirmOpen] = useState(false);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		(async () => {
			const data = await fetchAgent2Assignments();
			setAssignments(data);
		})();
	}, []);

	const filtered = useMemo(() => {
		return assignments.filter((a) =>
			(!filters.ward || a.ward === filters.ward) &&
			(!filters.vehicle_type || a.vehicle_type === filters.vehicle_type) &&
			(!filters.date || a.date === filters.date)
		);
	}, [assignments, filters]);

	async function handleReoptimize() {
		setLoading(true);
		try {
			await reoptimizeAssignments({ date: filters.date || new Date().toISOString().slice(0,10), ward: filters.ward, vehicle_type: filters.vehicle_type });
		} finally {
			setLoading(false);
			setConfirmOpen(false);
		}
	}

	return (
		<div>
			<Header />
			<div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-6">
				<Sidebar />
				<main id="main" className="space-y-6">
					<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm">
						<h1 className="font-semibold text-lg">Agent 2: Resource Allocation</h1>
						<div className="mt-3 grid grid-cols-1 md:grid-cols-4 gap-3">
							<Labeled>
								<select className="w-full border rounded px-2 py-2" value={filters.ward || ''} onChange={(e)=>setFilters(f=>({ ...f, ward: e.target.value || undefined }))} aria-label="Filter by ward">
									<option value="">All Wards</option>
									{Array.from(new Set(assignments.map(a=>a.ward))).map(w => <option key={w} value={w}>{w}</option>)}
								</select>
							</Labeled>
							<Labeled>
								<select className="w-full border rounded px-2 py-2" value={filters.vehicle_type || ''} onChange={(e)=>setFilters(f=>({ ...f, vehicle_type: e.target.value || undefined }))} aria-label="Filter by vehicle type">
									<option value="">All Vehicles</option>
									{Array.from(new Set(assignments.map(a=>a.vehicle_type))).map(v => <option key={v} value={v}>{v}</option>)}
								</select>
							</Labeled>
							<Labeled>
								<input type="date" className="w-full border rounded px-2 py-2" value={filters.date || ''} onChange={(e)=>setFilters(f=>({ ...f, date: e.target.value || undefined }))} aria-label="Filter by date" />
							</Labeled>
							<div className="flex items-end">
								<button onClick={()=>setConfirmOpen(true)} className="px-3 py-2 rounded border border-saffron text-white" style={{ backgroundColor: '#1a4f8a', borderColor: '#FF9933' }}>
									Re-optimize
								</button>
							</div>
						</div>
					</div>

					<section className="grid grid-cols-1 gap-4" aria-label="Assignments grouped by vehicle/worker">
						{filtered.map((a) => (
							<article key={a.id} className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm">
								<header className="flex flex-wrap items-center justify-between gap-2">
									<h3 className="font-semibold">{a.vehicle_id} • {a.worker_name}</h3>
									<div className="text-sm text-govMuted">{a.date} • {a.ward} • {a.vehicle_type}</div>
								</header>
								<div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
									<div className="md:col-span-2">
										<RoutePreview route={a.route} />
									</div>
									<div className="bg-gray-50 border border-gray-200 rounded p-3">
										<div className="text-sm text-govMuted">Sustainability</div>
										<div className="mt-2 space-y-1">
											<div className="font-semibold">Fuel saved: {a.metrics.fuel_saved_l} L</div>
											<div className="font-semibold">CO₂ reduced: {a.metrics.co2_reduced_kg} kg</div>
											<div className="font-semibold">Cost saved: ₹{a.metrics.cost_saved_inr}</div>
										</div>
									</div>
								</div>
							</article>
						))}
					</section>
				</main>
			</div>
			{confirmOpen && (
				<div role="dialog" aria-modal="true" className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
					<div className="bg-white rounded-lg2 p-4 w-full max-w-md">
						<h3 className="font-semibold mb-2">Re-optimize routes?</h3>
						<p className="text-sm text-govMuted">This will recompute assignments based on current filters.</p>
						<div className="mt-4 flex justify-end gap-2">
							<button className="px-3 py-2 rounded border" onClick={()=>setConfirmOpen(false)}>Cancel</button>
							<button className="px-3 py-2 rounded border border-saffron text-white" style={{ backgroundColor: '#1a4f8a', borderColor: '#FF9933' }} onClick={handleReoptimize} disabled={loading}>
								{loading ? 'Optimizing…' : 'Confirm'}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

function Labeled({ children }: any) {
	return (
		<label className="flex flex-col text-sm">
			<span className="sr-only">Filter</span>
			{children}
		</label>
	);
}

function RoutePreview({ route }: { route: { waypoint: { latitude: number; longitude: number }; distance_km: number }[] }) {
	const total = route.reduce((s, r) => s + r.distance_km, 0);
	return (
		<div className="border border-gray-200 rounded p-3">
			<div className="text-sm text-govMuted mb-2">Route preview (total {total.toFixed(1)} km)</div>
			<ol className="space-y-1 list-decimal list-inside">
				{route.map((r, i) => (
					<li key={i} className="text-sm">
						Waypoint {i + 1} • {r.distance_km.toFixed(1)} km • ({r.waypoint.latitude.toFixed(4)}, {r.waypoint.longitude.toFixed(4)})
					</li>
				))}
			</ol>
		</div>
	);
}


