import "./App.css";
import { useCircuitBreaker } from "./hooks/useCircuitBreaker";

function App() {
  const {
    circuitState,
    metrics,
    simulateFailure,
    setSimulateFailure,
    sendRequest,
    resetCircuit,
    openHalfState,
  } = useCircuitBreaker();

  return (
    <div className="container">
      <h1>Circuit Breaker Guard</h1>

      <div className="card">
        <h2>Circuit State</h2>

        <div
          className={`state ${
            circuitState === "CLOSED"
              ? "closed"
              : circuitState === "OPEN"
              ? "open"
              : "half"
          }`}
        >
          {circuitState}
        </div>

        <h3>Metrics</h3>

        <p>Successful Requests: {metrics.successfulRequests}</p>
        <p>Failed Requests: {metrics.failedRequests}</p>
        <p>Blocked Requests: {metrics.blockedRequests}</p>

        <div className="controls">
          <label>
            <input
              type="checkbox"
              checked={simulateFailure}
              onChange={(e) => setSimulateFailure(e.target.checked)}
            />
            Simulate Failure
          </label>
        </div>

        <div className="buttons">
          <button onClick={sendRequest}>
            Send Request
          </button>

          <button onClick={resetCircuit}>
            Reset Circuit
          </button>

          <button onClick={openHalfState}>
            Half Open
          </button>
        </div>

        {circuitState === "OPEN" && (
          <div className="alert">
            HTTP 503 - Circuit Breaker Open
          </div>
        )}
      </div>
    </div>
  );
}

export default App;