import { useState } from "react";
import type { CircuitBreakerMetrics, CircuitState } from "../types";
import { resilientFetch } from "../utils/ResilientFetcher";

export const useCircuitBreaker = () => {
  const [circuitState, setCircuitState] =
    useState<CircuitState>("CLOSED");

  const [metrics, setMetrics] = useState<CircuitBreakerMetrics>({
    successfulRequests: 0,
    failedRequests: 0,
    blockedRequests: 0,
  });

  const [simulateFailure, setSimulateFailure] = useState(false);

  const FAILURE_THRESHOLD = 3;
  const [failureCount, setFailureCount] = useState(0);

  const sendRequest = async () => {
    if (circuitState === "OPEN") {
      setMetrics((prev) => ({
        ...prev,
        blockedRequests: prev.blockedRequests + 1,
      }));
      return false;
    }

    try {
      await resilientFetch(simulateFailure);

      setMetrics((prev) => ({
        ...prev,
        successfulRequests: prev.successfulRequests + 1,
      }));

      setFailureCount(0);

      if (circuitState === "HALF_OPEN") {
        setCircuitState("CLOSED");
      }

      return true;
    } catch {
      const newFailureCount = failureCount + 1;

      setFailureCount(newFailureCount);

      setMetrics((prev) => ({
        ...prev,
        failedRequests: prev.failedRequests + 1,
      }));

      if (newFailureCount >= FAILURE_THRESHOLD) {
        setCircuitState("OPEN");
      }

      return false;
    }
  };

  const resetCircuit = () => {
    setCircuitState("CLOSED");
    setFailureCount(0);

    setMetrics({
      successfulRequests: 0,
      failedRequests: 0,
      blockedRequests: 0,
    });
  };

  const openHalfState = () => {
    setCircuitState("HALF_OPEN");
  };

  return {
    circuitState,
    metrics,
    simulateFailure,
    setSimulateFailure,
    sendRequest,
    resetCircuit,
    openHalfState,
  };
};