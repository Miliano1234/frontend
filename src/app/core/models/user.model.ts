export type UserRole = 'admin' | 'agent' | 'client';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  phone: string;
  avatar: string | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  role: Extract<UserRole, 'agent' | 'client'>;
  password: string;
  password2: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  user: User;
}
