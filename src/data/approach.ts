import type { EngineeringStep } from '../types';

export const engineeringSteps: EngineeringStep[] = [
  {
    step: '01',
    phase: 'Analysis & Domain Discovery',
    title: 'Understand the Problem',
    summary:
      'Map domain boundaries, throughput targets, latency budgets, and data consistency models before writing code. Identify bounded contexts and transactional invariants.',
    deliverables: [
      'Bounded context mapping & aggregate identification',
      'SLA definition (p99 latency targets, availability goals)',
      'Data consistency requirements (ACID vs Eventual Consistency)'
    ],
    mindset: 'Clarity on business domain and failure modes precedes architectural choices.'
  },
  {
    step: '02',
    phase: 'Architectural Blueprinting',
    title: 'Design the Architecture',
    summary:
      'Select communication protocols (synchronous gRPC vs asynchronous messaging), define storage engines per service, and establish API gateway boundaries.',
    deliverables: [
      'Communication topology (MassTransit / RabbitMQ topics & queues)',
      'Database-per-service storage selection (Relational vs Key-Value vs Document)',
      'API contracts & Swagger / Protobuf schema definitions'
    ],
    mindset: 'Isolate state early. High cohesion within services, loose coupling across network boundaries.'
  },
  {
    step: '03',
    phase: 'System Implementation',
    title: 'Engineer the Solution',
    summary:
      'Implement clean architecture with CQRS handlers, structured dependency injection, Polly resilience policies, and strict separation of domain rules from infrastructure.',
    deliverables: [
      'Domain layer with pure business logic and unit of work',
      'MediatR command & query handlers with validation pipelines',
      'HTTP resilience with exponential backoff and circuit breaker'
    ],
    mindset: 'Write explicit, testable, maintainable C# code. Avoid clever magic in favor of transparent patterns.'
  },
  {
    step: '04',
    phase: 'Verification & Quality',
    title: 'Test and Validate',
    summary:
      'Verify system behavior through unit test suites, integration tests with WebApplicationFactory, contract validation, and chaos/network fault simulation.',
    deliverables: [
      'Integration testing of API controllers & database migrations',
      'Consumer tests for RabbitMQ event handlers and idempotency',
      'Error pipeline testing for RFC 7807 problem details conformance'
    ],
    mindset: 'A backend is only as reliable as the boundary conditions it has been tested against.'
  },
  {
    step: '05',
    phase: 'Delivery & Observability',
    title: 'Deploy and Improve',
    summary:
      'Containerize services with Docker, wire distributed tracing with OpenTelemetry, monitor health check endpoints, and iterate based on telemetry data.',
    deliverables: [
      'Multi-stage Docker builds and docker-compose service mesh',
      'Distributed telemetry correlation across service hops in Kibana',
      'Automated health check probes for zero-downtime orchestration'
    ],
    mindset: 'Systems in production are dynamic; observable metrics and structured logs drive continuous refinement.'
  }
];
