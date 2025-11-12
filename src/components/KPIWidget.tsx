type Props = {
	label: string;
	value: string | number;
	alt?: string;
	color?: 'saffron' | 'green' | 'blue';
	spark?: number[];
};

export default function KPIWidget({ label, value, alt, color = 'blue', spark = [] }: Props) {
	const colorClass =
		color === 'saffron' ? 'border-saffron' : color === 'green' ? 'border-tricolorGreen' : 'border-govBlue';
	const stroke =
		color === 'saffron' ? '#FF9933' : color === 'green' ? '#138808' : '#1a4f8a';
	const max = Math.max(1, ...spark);
	return (
		<div className={`kpi-card anime-on-scroll rounded-lg2 border ${colorClass} bg-white p-4 shadow-sm`} role="group" aria-roledescription="KPI">
			<div className="text-sm text-govMuted">{label}</div>
			<div className="text-2xl font-semibold mt-1" aria-label={alt || label}>{value}</div>
			{spark.length > 1 && (
				<svg className="mt-2 w-full h-12" viewBox="0 0 100 40" role="img" aria-label={`${label} sparkline`}>
					<polyline
						fill="none"
						stroke={stroke}
						strokeWidth="2"
						points={spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${40 - (v / max) * 36 - 2}`).join(' ')}
					/>
				</svg>
			)}
		</div>
	);
}


