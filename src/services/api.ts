import Constants from 'expo-constants';

// API Service for future integrations
// This is where you'll add your API calls using TanStack Query

function resolveBaseURL() {
  const configuredBaseURL = ((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
      ?.EXPO_PUBLIC_API_URL as string | undefined) || 'http://localhost:3001' || 'https://api.example.com';

  if (!/localhost|127\.0\.0\.1/.test(configuredBaseURL)) {
    return configuredBaseURL;
  }

  const hostUri =
    (Constants.expoConfig as { hostUri?: string } | null)?.hostUri ||
    ((Constants as unknown as { manifest2?: { extra?: { expoClient?: { hostUri?: string } } } })
      .manifest2?.extra?.expoClient?.hostUri ?? '');

  const host = hostUri.split(':')[0];

  if (!host) {
    return configuredBaseURL;
  }

  return configuredBaseURL.replace('localhost', host).replace('127.0.0.1', host);
}

class ApiService {
  private baseURL: string = resolveBaseURL();

  async get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      let errorMessage = `API Error: ${response.status} ${response.statusText}`;

      try {
        const errorBody = await response.json();
        if (errorBody?.message) {
          errorMessage = errorBody.message;
        }
      } catch (error) {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  }

  async post<T>(endpoint: string, data?: any, options?: RequestInit): Promise<T> {
    return this.get<T>(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data?: any, options?: RequestInit): Promise<T> {
    return this.get<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.get<T>(endpoint, {
      ...options,
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
