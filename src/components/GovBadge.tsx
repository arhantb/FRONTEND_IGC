export default function GovBadge({ city }: { city: string }) {
	return (
		<div className="flex items-center gap-2" aria-label="Government identity badge">
			<div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-saffron">
				<span className="text-saffron font-bold">⚙</span>
			</div>
			<div className="flex flex-col leading-tight">
				<span className="text-sm">Government of</span>
				<span className="text-base font-semibold">{city}</span>
			</div>
		</div>
	);
}


