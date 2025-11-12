import { useState } from 'react';
import { postProofVerification, ProofItem } from '../lib/api';

export default function ProofReviewCard({ item, onAction }: { item: ProofItem; onAction?: () => void }) {
	const [submitting, setSubmitting] = useState(false);
	const suspicious = item.flags?.duplicate || item.flags?.recycled || item.gps_distance_m > 100 || item.similarity_score > 90;
	async function handle(decision: 'VERIFY' | 'QUESTION' | 'REJECT', reason?: string) {
		setSubmitting(true);
		try {
			await postProofVerification({ id: item.id, decision, reason });
			onAction?.();
		} finally {
			setSubmitting(false);
		}
	}
	return (
		<article className={`anime-on-scroll bg-white rounded-lg2 border ${suspicious ? 'border-yellow-400' : 'border-gray-200'} p-4 shadow-sm`} aria-label="Proof review item">
			<header className="flex items-center justify-between">
				<h3 className="font-semibold">#{item.complaint_id}</h3>
				{(item.flags?.duplicate || item.flags?.recycled) && (
					<span className="text-xs px-2 py-1 rounded border bg-yellow-100 text-yellow-800 border-yellow-300">Suspicious</span>
				)}
			</header>
			<div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
				<figure>
					<img src={item.before_image_url} alt="Before image proof" className="w-full h-48 object-cover rounded" />
					<figcaption className="text-sm text-govMuted mt-1">Before</figcaption>
				</figure>
				<figure>
					<img src={item.after_image_url} alt="After image proof" className="w-full h-48 object-cover rounded" />
					<figcaption className="text-sm text-govMuted mt-1">After</figcaption>
				</figure>
			</div>
			<div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3" role="group" aria-label="Validation metrics">
				<Metric label="Similarity" value={`${item.similarity_score}%`} />
				<Metric label="GPS distance" value={`${item.gps_distance_m} m`} />
				<Metric label="Time delta" value={`${item.timestamp_diff_min} min`} />
				<Metric label="Flags" value={`${Object.keys(item.flags || {}).filter((k) => (item.flags as any)[k]).join(', ') || 'None'}`} />
			</div>
			<div className="mt-4 flex flex-wrap gap-2">
				<button
					disabled={submitting}
					onClick={() => handle('VERIFY')}
					className="px-3 py-2 rounded border border-tricolorGreen text-white"
					style={{ backgroundColor: '#138808' }}
					aria-label="Approve proof"
				>
					Approve
				</button>
				<button
					disabled={submitting}
					onClick={() => handle('QUESTION', 'Needs human review')}
					className="px-3 py-2 rounded border border-saffron text-saffron bg-white"
					aria-label="Request human review"
				>
					Request Human Review
				</button>
				<button
					disabled={submitting}
					onClick={() => handle('REJECT', 'Invalid proof')}
					className="px-3 py-2 rounded border border-red-600 text-white bg-red-600"
					aria-label="Reject proof"
				>
					Reject
				</button>
			</div>
		</article>
	);
}

function Metric({ label, value }: { label: string; value: string }) {
	return (
		<div className="bg-gray-50 border border-gray-200 rounded p-2">
			<div className="text-xs text-govMuted">{label}</div>
			<div className="font-semibold">{value}</div>
		</div>
	);
}


