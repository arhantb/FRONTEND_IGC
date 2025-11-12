import { ComplaintTrend, CategoryBreakdown, WardData, AgentStatus } from './api';

export interface DashboardData {
  kpis: {
    total_complaints_24h: number;
    avg_resolution_time_minutes: number;
    verified_percentage: number;
    co2_saved_kg: number;
  };
  trends: ComplaintTrend[];
  categories: CategoryBreakdown[];
  wards: WardData[];
  agents: AgentStatus[];
  recent_reports: any[];
  sustainability: {
    fuel_saved_liters: number;
    co2_reduced_kg: number;
    trees_equivalent: number;
  };
}
