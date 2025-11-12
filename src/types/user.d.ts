export type UserRole = 'admin' | 'citizen' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  created_at?: string;
  last_login?: string;
}

export interface AdminUser extends User {
  role: 'admin';
  permissions: string[];
  department?: string;
}

export interface CitizenUser extends User {
  role: 'citizen';
  total_reports?: number;
  verified_reports?: number;
}
