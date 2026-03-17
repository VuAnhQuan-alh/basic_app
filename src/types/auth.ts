export interface User {
  id: string;
  email: string;
  name: string;
  givenName?: string;
  familyName?: string;
  identityToken?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
