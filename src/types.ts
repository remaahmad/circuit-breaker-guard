export type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN";

export interface CircuitBreakerMetrics {
  successfulRequests: number;
  failedRequests: number;
  blockedRequests: number;
}

export interface ServiceResponse {
  success: boolean;
  message: string;
}