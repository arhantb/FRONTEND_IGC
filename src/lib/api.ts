const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
const USE_MOCK = (process.env.NEXT_PUBLIC_API_MOCK || 'true') === 'true';

export type LatLng = { latitude: number; longitude: number };
export type Complaint = {
	complaint_id: string;
	category: string;
	location: LatLng;
	priority_score: number;
	status: 'NEW' | 'ASSIGNED' | 'RESOLVED' | 'VERIFIED' | 'REJECTED';
	created_at: string;
	images?: string[];
	ward?: string;
};

export type Agent2Assignment = {
	id: string;
	vehicle_id: string;
	worker_name: string;
	route: { waypoint: LatLng; distance_km: number }[];
	date: string;
	ward: string;
	vehicle_type: string;
	metrics: { fuel_saved_l: number; co2_reduced_kg: number; cost_saved_inr: number };
};

export type ProofItem = {
	id: string;
	complaint_id: string;
	before_image_url: string;
	after_image_url: string;
	similarity_score: number;
	gps_distance_m: number;
	timestamp_diff_min: number;
	flags?: { duplicate?: boolean; recycled?: boolean };
	status: 'PENDING' | 'VERIFIED' | 'QUESTIONABLE' | 'REJECTED';
};

export type AnalyticsPoint = { ts: string; count: number };
export type CategoryBreakdown = { category: string; count: number };

function getAuthHeaders(): HeadersInit {
	if (typeof window === 'undefined') return {};
	const token = window.localStorage.getItem('auth_token');
	return token ? { Authorization: `Bearer ${token}` } : {};
}

async function tryFetch(input: RequestInfo, init?: RequestInit) {
	try {
		const res = await fetch(input, {
			...init,
			headers: { 'Content-Type': 'application/json', ...(init?.headers || {}), ...getAuthHeaders() },
			credentials: 'include'
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		return res.json();
	} catch (e) {
		if (!USE_MOCK) throw e;
		return null;
	}
}

// Mock data
const mock = {
	complaints: Array.from({ length: 12 }).map((_, i) => ({
		complaint_id: `C${1000 + i}`,
		category: ['Garbage', 'Road', 'Water', 'Streetlight'][i % 4],
		location: { latitude: 18.5204 + i * 0.001, longitude: 73.8567 + i * 0.001 },
		priority_score: Math.round(Math.random() * 100),
		status: ['NEW', 'ASSIGNED', 'RESOLVED', 'VERIFIED'][i % 4] as Complaint['status'],
		created_at: new Date(Date.now() - i * 3600e3).toISOString(),
		images: [],
		ward: `Ward-${(i % 6) + 1}`
	})),
	assignments: Array.from({ length: 6 }).map((_, i) => ({
		id: `A${i + 1}`,
		vehicle_id: `TRK-${200 + i}`,
		worker_name: ['Ravi', 'Sita', 'Ayesha', 'Kunal', 'Priya', 'Aman'][i],
		date: new Date().toISOString().slice(0, 10),
		ward: `Ward-${(i % 6) + 1}`,
		vehicle_type: ['Truck', 'Tempo', 'Rickshaw'][i % 3],
		route: Array.from({ length: 4 }).map((__, j) => ({
			waypoint: { latitude: 18.52 + j * 0.002 + i * 0.0005, longitude: 73.85 + j * 0.002 + i * 0.0005 },
			distance_km: 0.8 + j * 0.4
		})),
		metrics: { fuel_saved_l: 3 + i, co2_reduced_kg: 7 + i * 2, cost_saved_inr: 120 + i * 30 }
	})),
	proofs: Array.from({ length: 8 }).map((_, i) => ({
		id: `P${i + 1}`,
		complaint_id: `C${1000 + i}`,
		before_image_url: `https://picsum.photos/seed/b${i}/400/250`,
		after_image_url: `https://picsum.photos/seed/a${i}/400/250`,
		similarity_score: Math.round(50 + Math.random() * 50),
		gps_distance_m: Math.round(Math.random() * 120),
		timestamp_diff_min: Math.round(Math.random() * 180),
		flags: { duplicate: i % 5 === 0, recycled: i % 7 === 0 },
		status: 'PENDING' as const
	})),
	analytics: {
		trend: Array.from({ length: 14 }).map((_, i) => ({
			ts: new Date(Date.now() - (13 - i) * 24 * 3600e3).toISOString().slice(0, 10),
			count: 40 + Math.round(Math.random() * 30)
		})),
		categories: ['Garbage', 'Road', 'Water', 'Streetlight', 'Drainage'].map((c) => ({
			category: c,
			count: 20 + Math.round(Math.random() * 50)
		}))
	}
};

export async function fetchRecentComplaints(limit = 20): Promise<Complaint[]> {
	const data = await tryFetch(`${BASE_URL}/complaints?limit=${limit}`);
	if (data) return data;
	return mock.complaints.slice(0, limit);
}

export async function fetchAgent2Assignments(batchId?: string): Promise<Agent2Assignment[]> {
	const url = batchId ? `${BASE_URL}/agents/2/assignments?batch_id=${batchId}` : `${BASE_URL}/agents/2/assignments`;
	const data = await tryFetch(url);
	if (data) return data;
	return mock.assignments;
}

export async function reoptimizeAssignments(params: { date: string; ward?: string; vehicle_type?: string }) {
	const data = await tryFetch(`${BASE_URL}/agents/2/reoptimize`, {
		method: 'POST',
		body: JSON.stringify(params)
	});
	if (data) return data;
	return { ok: true, message: 'Re-optimized (mock)' };
}

export async function fetchProofQueue(status?: 'PENDING' | 'VERIFIED' | 'QUESTIONABLE' | 'REJECTED'): Promise<ProofItem[]> {
	const url = status ? `${BASE_URL}/agents/3/proofs?status=${status}` : `${BASE_URL}/agents/3/proofs`;
	const data = await tryFetch(url);
	if (data) return data;
	return status ? mock.proofs.filter((p) => p.status === status) : mock.proofs;
}

export async function postProofVerification(action: { id: string; decision: 'VERIFY' | 'QUESTION' | 'REJECT'; reason?: string }) {
	const data = await tryFetch(`${BASE_URL}/agents/3/verify`, {
		method: 'POST',
		body: JSON.stringify(action)
	});
	if (data) return data;
	return { ok: true, message: 'Recorded (mock)' };
}

export async function getAnalytics(query: { start: string; end: string; wards?: string[] }) {
	const url = new URL(`${BASE_URL}/analytics`);
	Object.entries(query).forEach(([k, v]) => {
		if (v) url.searchParams.set(k, Array.isArray(v) ? v.join(',') : String(v));
	});
	const data = await tryFetch(url.toString());
	if (data) return data;
	return { trend: mock.analytics.trend, categories: mock.analytics.categories };
}

export async function getDashboardKpis() {
	const data = await tryFetch(`${BASE_URL}/dashboard/kpis`);
	if (data) return data;
	return {
		total_24h: 128,
		avg_resolution_hours: 36,
		verified_percent: 72,
		co2_saved_kg: 950
	};
}

import axios, { AxiosInstance } from 'axios';
import { Report, ClassificationResult, ReportSubmission } from '@/types/report';

// Create axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// API response types
interface SubmitReportResponse {
  report_id: string;
}

interface UploadPhotoResponse {
  url: string;
}

/**
 * Submit a new report to the backend
 */
export async function submitReport(
  report: ReportSubmission
): Promise<string> {
  try {
    const response = await apiClient.post<SubmitReportResponse>(
      '/api/reports/submit',
      report
    );
    return response.data.report_id;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 'Failed to submit report'
      );
    }
    throw error;
  }
}

/**
 * Upload a photo file to the backend
 */
export async function uploadPhoto(file: File): Promise<string> {
  try {
    const formData = new FormData();
    formData.append('image', file);

    const response = await apiClient.post<UploadPhotoResponse>(
      '/api/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data.url;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 'Failed to upload photo'
      );
    }
    throw error;
  }
}

/**
 * Validate and classify a report (via proxy route)
 */
export async function validateReport(
  reportId: string
): Promise<ClassificationResult> {
  try {
    const response = await apiClient.post<ClassificationResult>(
      '/api/proxy/validate',
      { report_id: reportId }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 'Failed to validate report'
      );
    }
    throw error;
  }
}

/**
 * Fetch a report by ID
 */
export async function getReport(reportId: string): Promise<Report> {
  try {
    const response = await apiClient.get<Report>(`/api/reports/${reportId}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 'Failed to fetch report'
      );
    }
    throw error;
  }
}

/**
 * Submit feedback on classification (confirm or contest)
 */
export async function submitFeedback(
  reportId: string,
  feedback: { confirmed: boolean; comment?: string }
): Promise<void> {
  try {
    await apiClient.post(`/api/reports/${reportId}/feedback`, feedback);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 'Failed to submit feedback'
      );
    }
    throw error;
  }
}

/**
 * Escalate a report
 */
export async function escalateReport(reportId: string): Promise<void> {
  try {
    await apiClient.post(`/api/reports/escalate`, { report_id: reportId });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 'Failed to escalate report'
      );
    }
    throw error;
  }
}

/**
 * Get all reports for the current user
 */
export async function getMyReports(): Promise<Report[]> {
  try {
    const response = await apiClient.get<Report[]>('/api/reports');
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 'Failed to fetch reports'
      );
    }
    throw error;
  }
}

