// Mock data for development and testing
import { DashboardKPI, ComplaintTrend, CategoryBreakdown, WardData, AgentStatus, VehicleAssignment, ProofReview, TimeSeriesData } from '@/types/api';

// Dashboard Mock Data
export const mockKPIs: DashboardKPI = {
  total_complaints_24h: 342,
  avg_resolution_time_minutes: 185,
  verified_percentage: 87.5,
  co2_saved_kg: 1250,
};

export const mockTrends: ComplaintTrend[] = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  count: Math.floor(Math.random() * 100) + 200,
}));

export const mockCategories: CategoryBreakdown[] = [
  { category: 'road_damage', count: 450, percentage: 35.2 },
  { category: 'drainage', count: 320, percentage: 25.1 },
  { category: 'waste_dumping', count: 215, percentage: 16.8 },
  { category: 'street_lighting', count: 180, percentage: 14.1 },
  { category: 'water_supply', count: 112, percentage: 8.8 },
];

export const mockWards: WardData[] = [
  { ward_id: 'W001', ward_name: 'Ward 1 - Andheri East', complaint_count: 145, coordinates: [19.1136, 72.8697] },
  { ward_id: 'W002', ward_name: 'Ward 2 - Bandra West', complaint_count: 223, coordinates: [19.0596, 72.8295] },
  { ward_id: 'W003', ward_name: 'Ward 3 - Borivali', complaint_count: 187, coordinates: [19.2403, 72.8583] },
  { ward_id: 'W004', ward_name: 'Ward 4 - Colaba', complaint_count: 98, coordinates: [18.9067, 72.8147] },
  { ward_id: 'W005', ward_name: 'Ward 5 - Dadar', complaint_count: 312, coordinates: [19.0176, 72.8561] },
];

export const mockAgentStatus: AgentStatus[] = [
  { agent_id: 'agent1', agent_name: 'Report Classifier', status: 'active', last_run: new Date(Date.now() - 5 * 60 * 1000).toISOString(), total_processed: 3420 },
  { agent_id: 'agent2', agent_name: 'Resource Allocator', status: 'active', last_run: new Date(Date.now() - 12 * 60 * 1000).toISOString(), total_processed: 1850 },
  { agent_id: 'agent3', agent_name: 'Proof Verifier', status: 'active', last_run: new Date(Date.now() - 3 * 60 * 1000).toISOString(), total_processed: 2210 },
  { agent_id: 'agent4', agent_name: 'Analytics Engine', status: 'idle', last_run: new Date(Date.now() - 45 * 60 * 1000).toISOString(), total_processed: 8750 },
];

export const mockRecentReports = [
  { report_id: 'R12345', category: 'road_damage', location: { lat: 19.0760, lon: 72.8777, ward: 'W002' }, reported_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), status: 'verified' },
  { report_id: 'R12346', category: 'drainage', location: { lat: 19.1136, lon: 72.8697, ward: 'W001' }, reported_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), status: 'pending' },
  { report_id: 'R12347', category: 'waste_dumping', location: { lat: 19.0596, lon: 72.8295, ward: 'W002' }, reported_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), status: 'verified' },
  { report_id: 'R12348', category: 'street_lighting', location: { lat: 19.2403, lon: 72.8583, ward: 'W003' }, reported_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), status: 'in_progress' },
  { report_id: 'R12349', category: 'water_supply', location: { lat: 18.9067, lon: 72.8147, ward: 'W004' }, reported_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), status: 'verified' },
];

// Agent 2 Mock Data
export const mockVehicleAssignments: VehicleAssignment[] = [
  {
    vehicle_id: 'V001',
    vehicle_type: 'truck',
    driver_name: 'Rajesh Kumar',
    complaints: ['R12345', 'R12347', 'R12350'],
    route: [
      { complaint_id: 'R12345', location: { lat: 19.0760, lon: 72.8777 }, sequence: 1, category: 'road_damage' },
      { complaint_id: 'R12347', location: { lat: 19.0596, lon: 72.8295 }, sequence: 2, category: 'waste_dumping' },
      { complaint_id: 'R12350', location: { lat: 19.0176, lon: 72.8561 }, sequence: 3, category: 'drainage' },
    ],
    estimated_duration_minutes: 145,
    distance_km: 12.5,
  },
  {
    vehicle_id: 'V002',
    vehicle_type: 'van',
    driver_name: 'Priya Sharma',
    complaints: ['R12346', 'R12348'],
    route: [
      { complaint_id: 'R12346', location: { lat: 19.1136, lon: 72.8697 }, sequence: 1, category: 'drainage' },
      { complaint_id: 'R12348', location: { lat: 19.2403, lon: 72.8583 }, sequence: 2, category: 'street_lighting' },
    ],
    estimated_duration_minutes: 95,
    distance_km: 8.2,
  },
];

export const mockSustainabilityMetrics = {
  fuel_saved_liters: 125.5,
  co2_reduced_kg: 312.8,
  cost_saved_inr: 11250,
  efficiency_improvement_percentage: 23.5,
};

// Agent 3 Mock Data
export const mockProofQueue: ProofReview[] = [
  {
    proof_id: 'P001',
    complaint_id: 'R12345',
    before_image: {
      image_url: 'https://picsum.photos/seed/before1/400/300',
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
      location: { lat: 19.0760, lon: 72.8777 },
    },
    after_image: {
      image_url: 'https://picsum.photos/seed/after1/400/300',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      location: { lat: 19.0762, lon: 72.8779 },
    },
    similarity_score: 92.5,
    gps_distance_meters: 25,
    time_difference_hours: 46,
    status: 'PENDING',
    flags: [],
  },
  {
    proof_id: 'P002',
    complaint_id: 'R12347',
    before_image: {
      image_url: 'https://picsum.photos/seed/before2/400/300',
      timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
      location: { lat: 19.0596, lon: 72.8295 },
    },
    after_image: {
      image_url: 'https://picsum.photos/seed/after2/400/300',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      location: { lat: 19.0598, lon: 72.8300 },
    },
    similarity_score: 45.2,
    gps_distance_meters: 350,
    time_difference_hours: 68,
    status: 'QUESTIONABLE',
    flags: ['location_mismatch', 'low_similarity'],
  },
  {
    proof_id: 'P003',
    complaint_id: 'R12349',
    before_image: {
      image_url: 'https://picsum.photos/seed/before3/400/300',
      timestamp: new Date(Date.now() - 96 * 60 * 60 * 1000).toISOString(),
      location: { lat: 18.9067, lon: 72.8147 },
    },
    after_image: {
      image_url: 'https://picsum.photos/seed/after3/400/300',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      location: { lat: 18.9065, lon: 72.8145 },
    },
    similarity_score: 88.7,
    gps_distance_meters: 18,
    time_difference_hours: 95,
    status: 'VERIFIED',
    flags: [],
  },
];

// Agent 4 Mock Data
export const mockTimeSeriesData: TimeSeriesData[] = Array.from({ length: 90 }, (_, i) => ({
  timestamp: new Date(Date.now() - (89 - i) * 24 * 60 * 60 * 1000).toISOString(),
  value: Math.floor(Math.random() * 150) + 150,
  label: `Day ${i + 1}`,
}));

export const mockWardLeaderboard = [
  { ward_id: 'W005', ward_name: 'Ward 5 - Dadar', total_complaints: 312, resolved_complaints: 298, avg_resolution_time_hours: 3.2, ranking: 1 },
  { ward_id: 'W002', ward_name: 'Ward 2 - Bandra West', total_complaints: 223, resolved_complaints: 205, avg_resolution_time_hours: 4.1, ranking: 2 },
  { ward_id: 'W003', ward_name: 'Ward 3 - Borivali', total_complaints: 187, resolved_complaints: 172, avg_resolution_time_hours: 3.8, ranking: 3 },
  { ward_id: 'W001', ward_name: 'Ward 1 - Andheri East', total_complaints: 145, resolved_complaints: 130, avg_resolution_time_hours: 5.2, ranking: 4 },
  { ward_id: 'W004', ward_name: 'Ward 4 - Colaba', total_complaints: 98, resolved_complaints: 88, avg_resolution_time_hours: 4.5, ranking: 5 },
];

export const mockForecast = Array.from({ length: 7 }, (_, i) => ({
  date: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  predicted_complaints: Math.floor(Math.random() * 50) + 280,
  confidence_interval: [
    Math.floor(Math.random() * 30) + 250,
    Math.floor(Math.random() * 30) + 320,
  ] as [number, number],
}));
