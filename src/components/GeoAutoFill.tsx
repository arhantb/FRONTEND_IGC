import { useEffect, useState } from 'react';

type Props = {
	onLocation: (coords: { latitude: number; longitude: number } | null) => void;
};

export default function GeoAutoFill({ onLocation }: Props) {
	const [consent, setConsent] = useState<boolean | null>(null);
	const [error, setError] = useState<string | null>(null);
	useEffect(() => {
		if (consent !== true) return;
		if (!navigator.geolocation) {
			setError('Geolocation not supported');
			onLocation(null);
			return;
		}
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				onLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
			},
			(err) => {
				setError(err.message);
				onLocation(null);
			},
			{ enableHighAccuracy: true, maximumAge: 60_000, timeout: 10_000 }
		);
	}, [consent, onLocation]);
	return (
		<div className="bg-white border border-gray-200 rounded p-3">
			<p className="text-sm">Allow access to your device location to auto-fill report location?</p>
			<div className="mt-2 flex gap-2">
				<button
					onClick={() => setConsent(true)}
					className="px-3 py-2 rounded border border-saffron text-white"
					style={{ backgroundColor: '#1a4f8a', borderColor: '#FF9933' }}
				>
					Allow
				</button>
				<button
					onClick={() => setConsent(false)}
					className="px-3 py-2 rounded border border-gray-300"
				>
					Deny
				</button>
			</div>
			{consent === false && <p className="text-xs text-govMuted mt-2">You can enter location manually.</p>}
			{error && <p className="text-xs text-red-600 mt-2" role="alert">{error}</p>}
		</div>
	);
}


