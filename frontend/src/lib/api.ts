import axios, { AxiosError } from 'axios';
import { ApiResponse, RepoAnalysis, RepoSummary } from '@/types/repo';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },

  timeout: 30000,
});

apiClient.interceptors.response.use(

  (response) => response,

  (error: AxiosError<{ error: string }>) => {
    if (error.response) {
      const serverMessage = error.response.data?.error;
      throw new Error(serverMessage || `Server error: ${error.response.status}`);
    } else if (error.request) {
      throw new Error(
        'Cannot reach the server. Make sure the backend is running on port 5000.'
      );
    } else {
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

export const analyzeRepo = async (repoUrl: string): Promise<{
  data: RepoAnalysis;
  fromCache: boolean;
  elapsedSeconds?: number;
  analyzedAt: string;
}> => {
  const response = await apiClient.post<ApiResponse<RepoAnalysis>>('/api/repo/analyze', {
    repoUrl,
  });

  return {
    data: response.data.data,
    fromCache: response.data.fromCache ?? false,
    elapsedSeconds: response.data.elapsedSeconds,
    analyzedAt: response.data.analyzedAt ?? new Date().toISOString(),
  };
};

export const getHistory = async (limit = 10): Promise<RepoSummary[]> => {
  const response = await apiClient.get<ApiResponse<RepoSummary[]>>(
    `/api/repo/history?limit=${limit}`
  );
  return response.data.data;
};

export const clearCache = async (repoUrl: string): Promise<boolean> => {
  const response = await apiClient.delete<{ success: boolean; deleted: boolean }>(
    '/api/repo/cache',
    { data: { repoUrl } }  
  );
  return response.data.deleted;
};

export const checkHealth = async (): Promise<boolean> => {
  try {
    await apiClient.get('/api/repo/health');
    return true;
  } catch {
    return false;
  }
};