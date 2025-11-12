import { http, HttpResponse } from 'msw';
import {
  mockKPIs,
  mockTrends,
  mockCategories,
  mockWards,
  mockAgentStatus,
  mockRecentReports,
  mockVehicleAssignments,
  mockSustainabilityMetrics,
  mockProofQueue,
  mockTimeSeriesData,
  mockWardLeaderboard,
  mockForecast,
} from './data';

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const handlers = [
  // Dashboard endpoints
  http.get(`${baseURL}/dashboard/kpis`, () => {
    return HttpResponse.json(mockKPIs);
  }),

  http.get(`${baseURL}/complaints`, ({ request }) => {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '20');
    return HttpResponse.json(mockRecentReports.slice(0, limit));
  }),

  http.get(`${baseURL}/analytics/trends`, ({ request }) => {
    const url = new URL(request.url);
    const days = parseInt(url.searchParams.get('days') || '30');
    return HttpResponse.json(mockTrends.slice(-days));
  }),

  http.get(`${baseURL}/analytics/categories`, () => {
    return HttpResponse.json(mockCategories);
  }),

  http.get(`${baseURL}/analytics/wards`, () => {
    return HttpResponse.json(mockWards);
  }),

  http.get(`${baseURL}/agents/status`, () => {
    return HttpResponse.json(mockAgentStatus);
  }),

  // Agent 2 endpoints
  http.get(`${baseURL}/agents/2/assignments`, ({ request }) => {
    const url = new URL(request.url);
    const batchId = url.searchParams.get('batch_id');
    return HttpResponse.json(mockVehicleAssignments);
  }),

  http.post(`${baseURL}/agents/2/optimize`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      success: true,
      message: 'Re-optimization scheduled',
      batch_id: 'BATCH_' + Date.now(),
    });
  }),

  http.get(`${baseURL}/agents/2/sustainability`, () => {
    return HttpResponse.json(mockSustainabilityMetrics);
  }),

  // Agent 3 endpoints
  http.get(`${baseURL}/agents/3/proofs`, ({ request }) => {
    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    if (status) {
      return HttpResponse.json(
        mockProofQueue.filter((p) => p.status === status.toUpperCase())
      );
    }
    return HttpResponse.json(mockProofQueue);
  }),

  http.post(`${baseURL}/agents/3/proofs/:proofId`, async ({ params, request }) => {
    const body = await request.json();
    return HttpResponse.json({
      success: true,
      message: `Proof ${params.proofId} ${body.action}ed successfully`,
    });
  }),

  // Agent 4 endpoints
  http.get(`${baseURL}/analytics/query`, ({ request }) => {
    const url = new URL(request.url);
    return HttpResponse.json({
      timeseries: mockTimeSeriesData,
      categories: mockCategories,
      summary: {
        total: 1277,
        resolved: 1115,
        pending: 162,
      },
    });
  }),

  http.post(`${baseURL}/analytics/export`, async ({ request }) => {
    const body = await request.json();
    const csvData = 'Date,Count\n' + mockTrends.map(t => `${t.date},${t.count}`).join('\n');
    return HttpResponse.text(csvData, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="export.csv"',
      },
    });
  }),

  http.get(`${baseURL}/analytics/forecast`, ({ request }) => {
    const url = new URL(request.url);
    const days = parseInt(url.searchParams.get('days') || '7');
    return HttpResponse.json(mockForecast.slice(0, days));
  }),

  http.post(`${baseURL}/analytics/insights`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({
      insight: 'Based on historical trends, complaint volume typically increases by 15-20% during monsoon season. Ward 5 (Dadar) shows the highest resolution efficiency with an average of 3.2 hours per complaint.',
      confidence: 0.87,
      supporting_data: {
        trend_increase: 17.5,
        best_ward: 'W005',
      },
    });
  }),

  http.get(`${baseURL}/analytics/ward-leaderboard`, () => {
    return HttpResponse.json(mockWardLeaderboard);
  }),
];
