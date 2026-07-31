export type UserRole = "customer" | "admin";

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  companyName?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password?: string;
  rememberMe?: boolean;
}

export interface AuthResponse {
  success: boolean;
  user?: AuthUser;
  token?: string;
  message?: string;
  error?: string;
}

export interface SessionState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface IAuthServiceAdapter {
  login(credentials: LoginCredentials, role: UserRole): Promise<AuthResponse>;
  logout(): Promise<void>;
  getCurrentSession(): Promise<AuthUser | null>;
  registerPlaceholder(data: Record<string, any>): Promise<AuthResponse>;
}
