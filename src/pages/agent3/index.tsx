import { useEffect, useMemo, useState } from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import ProofReviewCard from '../../components/ProofReviewCard';
import { fetchProofQueue } from '../../lib/api';
import useOnScrollAnime from '../../lib/useOnScrollAnime';
import { useI18n } from '../../lib/i18n';

export default function Agent3Page() {
	const { t } = useI18n();
	useOnScrollAnime('.anime-on-scroll');
	const [items, setItems] = useState<any[]>([]);
	const [status, setStatus] = useState<'PENDING' | 'VERIFIED' | 'QUESTIONABLE' | 'REJECTED' | ''>('PENDING');

	async function load() {
		const data = await fetchProofQueue(status || undefined);
		setItems(data);
	}
	useEffect(() => { load(); }, [status]);

	return (
		<div>
			<Header />
			<div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-6">
				<Sidebar />
				<main id="main" className="space-y-6">
					<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm">
						<h1 className="font-semibold text-lg">Agent 3: Proof Verification</h1>
						<div className="mt-2">
							<label className="text-sm">
								<span className="sr-only">Filter status</span>
								<select value={status} onChange={(e)=>setStatus(e.target.value as any)} className="border rounded px-2 py-2">
									<option value="">All</option>
									<option value="PENDING">Pending</option>
									<option value="VERIFIED">Verified</option>
									<option value="QUESTIONABLE">Questionable</option>
									<option value="REJECTED">Rejected</option>
								</select>
							</label>
						</div>
					</div>
					<section className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-label="Proof review queue">
						{items.map((it) => (
							<ProofReviewCard key={it.id} item={it} onAction={load} />
						))}
					</section>
				</main>
			</div>
		</div>
	);
}


