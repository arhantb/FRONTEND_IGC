'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

type Props = {
	points?: { id: string; lat: number; lng: number; label?: string }[];
	center?: { lat: number; lng: number };
	zoom?: number;
};

// Fix for default marker icon in Next.js — run only on client and load leaflet dynamically
useEffect(() => {
	if (typeof window === 'undefined') return;

	// dynamic import to avoid requiring leaflet during SSR
	import('leaflet').then((L) => {
		try {
			// some bundlers expose as default, handle both
			const lib = (L as any).default || L;
			// delete existing getter and set CDN icons
			delete (lib.Icon.Default.prototype as any)._getIconUrl;
			lib.Icon.Default.mergeOptions({
				iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
				iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
				shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
			});
		} catch (e) {
			// ignore if leaflet can't be configured
			// console.warn('leaflet icon patch failed', e);
		}
	});
}, []);

export default function MapView({ 
	points = [], 
	center = { lat: 20.5937, lng: 78.9629 }, // India center
	zoom = 5 
}: Props) {
	const defaultCenter = center || { lat: 20.5937, lng: 78.9629 };

	return (
		<div
			className="anime-on-scroll rounded-lg border border-gray-200 bg-white p-2 overflow-hidden"
			aria-label="Map showing complaint locations"
			role="region"
		>
			<MapContainer
				center={[defaultCenter.lat, defaultCenter.lng]}
				zoom={zoom}
				style={{ height: '400px', width: '100%' }}
				className="z-0"
			>
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>
				{points.map((point) => (
					<Marker key={point.id} position={[point.lat, point.lng]}>
						<Popup>
							<div className="text-sm">
								<strong>{point.label || 'Location'}</strong>
								<p className="text-xs text-gray-600">{point.id}</p>
								<p className="text-xs text-gray-600">
									{point.lat.toFixed(4)}, {point.lng.toFixed(4)}
								</p>
							</div>
						</Popup>
					</Marker>
				))}
			</MapContainer>
		</div>
	);
}


