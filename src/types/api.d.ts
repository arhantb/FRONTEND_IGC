// Dashboard Types
export interface DashboardKPI {
  total_complaints_24h: number;
  avg_resolution_time_minutes: number;
  verified_percentage: number;
  co2_saved_kg: number;
}

export interface ComplaintTrend {
  date: string;
  count: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  percentage: number;
}

export interface WardData {
  ward_id: string;
  ward_name: string;
  complaint_count: number;
  coordinates: [number, number];
}

export interface AgentStatus {
  agent_id: string;
  agent_name: string;
  status: 'active' | 'idle' | 'error';
  last_run: string;
  total_processed: number;
}

// Agent 2: Resource Allocation Types
export interface VehicleAssignment {
  vehicle_id: string;
  vehicle_type: 'truck' | 'van' | 'bike';
  driver_name: string;
  complaints: string[]; // complaint IDs
  route: RouteWaypoint[];
  estimated_duration_minutes: number;
  distance_km: number;
}

export interface RouteWaypoint {
  complaint_id: string;
  location: { lat: number; lon: number };
  sequence: number;
  category: string;
}

export interface SustainabilityMetrics {
  fuel_saved_liters: number;
  co2_reduced_kg: number;
  cost_saved_inr: number;
  efficiency_improvement_percentage: number;
}

export interface OptimizationRequest {
  batch_id?: string;
  ward?: string;
  date_range?: { start: string; end: string };
}

// Agent 3: Proof Verification Types
export type ProofStatus = 'VERIFIED' | 'QUESTIONABLE' | 'REJECTED' | 'PENDING';

export interface ProofImage {
  image_url: string;
  timestamp: string;
  location: { lat: number; lon: number };
}

export interface ProofReview {
  proof_id: string;
  complaint_id: string;
  before_image: ProofImage;
  after_image: ProofImage;
  similarity_score: number; // 0-100
  gps_distance_meters: number;
  time_difference_hours: number;
  status: ProofStatus;
  flags: string[]; // e.g., ['recycled_image', 'location_mismatch']
  reviewer_notes?: string;
}

export interface ProofVerificationRequest {
  proof_id: string;
  action: 'approve' | 'reject' | 'request_review';
  reason?: string;
}

// Agent 4: Analytics Types
export interface AnalyticsQuery {
  start_date: string;
  end_date: string;
  wards?: string[];
  categories?: string[];
  status?: string[];
}

export interface TimeSeriesData {
  timestamp: string;
  value: number;
  label?: string;
}

export interface WardLeaderboard {
  ward_id: string;
  ward_name: string;
  total_complaints: number;
  resolved_complaints: number;
  avg_resolution_time_hours: number;
  ranking: number;
}

export interface ForecastData {
  date: string;
  predicted_complaints: number;
  confidence_interval: [number, number];
}

export interface InsightRequest {
  query: string;
  context: AnalyticsQuery;
}

export interface InsightResponse {
  insight: string;
  confidence: number;
  supporting_data: any;
}

// Export formats
export type ExportFormat = 'csv' | 'json' | 'xlsx';

export interface ExportRequest {
  query: AnalyticsQuery;
  format: ExportFormat;
}
