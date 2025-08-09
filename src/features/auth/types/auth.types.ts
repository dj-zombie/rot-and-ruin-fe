export interface LoginRequest {
  username?: string | null;
  password?: string | null;
}

export interface RegisterRequest {
  username?: string | null;
  password?: string | null;
  email?: string | null;
}

export interface AuthResponse {
  token?: string | null;
  username?: string | null;
  isAdmin: boolean;
}
