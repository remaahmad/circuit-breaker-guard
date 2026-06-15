# Circuit Breaker Guard

A React + TypeScript application that simulates the Circuit Breaker design pattern used in distributed systems to prevent cascading failures and improve service resilience.

## Features

* Circuit Breaker state management
* CLOSED, OPEN, and HALF_OPEN states
* Failure simulation
* Request blocking when circuit is open
* HTTP 503 error simulation
* Metrics dashboard
* Circuit reset functionality
* React Hooks implementation
* TypeScript type safety

## Circuit States

### CLOSED
Requests are allowed to pass normally.

### OPEN
Requests are blocked after multiple failures to protect the system.

### HALF_OPEN
Allows limited requests to test whether the service has recovered.

## Technologies

* React
* TypeScript
* Vite

## Installation

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```text
src/
├── hooks/
│   └── useCircuitBreaker.ts
├── utils/
│   └── ResilientFetcher.ts
├── App.tsx
├── types.ts
└── main.tsx
```

## Simulation

1. Send normal requests while the circuit is CLOSED.
2. Enable "Simulate Failure".
3. Generate multiple failed requests.
4. Observe the circuit transition to OPEN.
5. Use HALF_OPEN to test recovery.
6. Reset the circuit to return to CLOSED state.

## Learning Objectives

* Understand the Circuit Breaker pattern.
* Prevent cascading failures in distributed systems.
* Improve fault tolerance and service resilience.
* Simulate service recovery workflows.