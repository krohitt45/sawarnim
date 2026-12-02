export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown[];
  timestamp?: string;
}

export function successResponse<T>(message: string, data?: T): ApiResponse<T> {
  return {
    success: true,
    message,
    ...(data !== undefined && { data }),
    timestamp: new Date().toISOString(),
  };
}

export function errorResponse(message: string, errors?: unknown[]): ApiResponse {
  return {
    success: false,
    message,
    ...(errors !== undefined && { errors }),
    timestamp: new Date().toISOString(),
  };
}
