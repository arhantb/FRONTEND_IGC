type Props = {
	title: string;
	status: 'OK' | 'WARNING' | 'DOWN';
	counts: { queued?: number; processing?: number; done?: number };
	lastRun: string;
};

export default function AgentCard({ title, status, counts, lastRun }: Props) {
	const badgeColor =
		status === 'OK' ? 'bg-green-100 text-green-700 border-green-300' :
		status === 'WARNING' ? 'bg-yellow-100 text-yellow-700 border-yellow-300' :
		'bg-red-100 text-red-700 border-red-300';
	return (
		<div className="anime-on-scroll bg-white rounded-lg2 border border-gray-200 p-4 shadow-sm">
			<div className="flex items-center justify-between">
				<h3 className="font-semibold">{title}</h3>
				<span className={`text-xs px-2 py-1 rounded border ${badgeColor}`}>{status}</span>
			</div>
			<div className="grid grid-cols-3 gap-4 mt-3" aria-label="Agent stats">
				<div>
					<div className="text-sm text-govMuted">Queued</div>
					<div className="text-lg font-semibold">{counts.queued ?? 0}</div>
				</div>
				<div>
					<div className="text-sm text-govMuted">Processing</div>
					<div className="text-lg font-semibold">{counts.processing ?? 0}</div>
				</div>
				<div>
					<div className="text-sm text-govMuted">Done</div>
					<div className="text-lg font-semibold">{counts.done ?? 0}</div>
				</div>
			</div>
			<div className="text-xs text-govMuted mt-3">Last run: {lastRun}</div>
		</div>
	);
}


