/** Standard API envelopes shared by apps/api and apps/mobile (Plan Phase 4 baseline). */
export interface ApiSuccess<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorDetail {
  code: string;
  message: string;
  fieldErrors?: Record<string, string[]>;
  requestId?: string;
}

export interface ApiFailure {
  error: ApiErrorDetail;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export interface HealthData {
  status: "ok";
  service: "api";
  version: string;
  environment: string;
  timestamp: string;
}

export type HealthResponse = ApiSuccess<HealthData>;

export const API_ROUTES = {
  health: "/api/v1/health",
} as const;
