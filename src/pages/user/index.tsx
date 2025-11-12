import Link from 'next/link';

export default function UserHome() {
	return (
		<main id="main" className="max-w-3xl mx-auto p-6">
			<h1 className="text-2xl font-semibold mb-2">Citizen Portal</h1>
			<p className="text-govMuted mb-4">Report issues, track complaints, and view acknowledgements.</p>
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
				<Link className="block border rounded-lg2 p-4 bg-white hover:bg-gray-50" href="/user/report">Report Issue</Link>
				<Link className="block border rounded-lg2 p-4 bg-white hover:bg-gray-50" href="/user/track">Track</Link>
				<Link className="block border rounded-lg2 p-4 bg-white hover:bg-gray-50" href="/user/my-reports">My Reports</Link>
			</div>
		</main>
	);
}


