import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend-engineering',
    index: '01',
    title: 'Backend Engineering',
    subtitle: 'High-throughput runtime mechanics & API contracts',
    architecturalRole: 'Execution layer responsible for request pipelines, memory efficiency, and protocol negotiation.',
    skills: [
      { name: 'C#', levelAnnotation: 'Modern Syntax & Memory Semantics', context: 'LINQ, async/await ValueTask, records, pattern matching', isCore: true },
      { name: '.NET 9 / 10', levelAnnotation: 'Core Runtime Framework', context: 'Kestrel web server, dependency injection, minimal APIs', isCore: true },
      { name: 'ASP.NET Core Web API', levelAnnotation: 'REST & RPC Controllers', context: 'Custom filters, model binding, content negotiation', isCore: true },
      { name: 'RESTful APIs', levelAnnotation: 'Contract Design', context: 'Resource modeling, idempotency, HTTP status semantics', isCore: true },
      { name: 'gRPC', levelAnnotation: 'Binary Protocol Buffers', context: 'Inter-service communication with sub-millisecond serialization', isCore: true },
      { name: 'HTTP Resilience', levelAnnotation: 'Polly Fault Tolerance', context: 'Exponential backoff retries, circuit breakers, timeout policies', isCore: true },
      { name: 'API Versioning', levelAnnotation: 'Backward Compatibility', context: 'URL & header versioning strategies for non-breaking API evolution' }
    ]
  },
  {
    id: 'software-architecture',
    index: '02',
    title: 'Software Architecture',
    subtitle: 'Decoupling, maintainability & boundary isolation',
    architecturalRole: 'Structural design preventing domain erosion and facilitating testability and domain clarity.',
    skills: [
      { name: 'Clean / Onion Architecture', levelAnnotation: 'Domain-Centric Separation', context: 'Strict dependency inversion keeping domain models isolated from external frameworks', isCore: true },
      { name: 'CQRS & MediatR', levelAnnotation: 'Command Query Segregation', context: 'In-process dispatching separating read projections from write transactional handlers', isCore: true },
      { name: 'Repository & Service Patterns', levelAnnotation: 'Data Access Abstraction', context: 'Decoupled data queries, unit of work coordination, clean service contracts', isCore: true },
      { name: 'Domain Modeling', levelAnnotation: 'Bounded Contexts', context: 'Aggregates, entities, value objects, and domain event dispatching' },
      { name: 'Pipeline Behaviors', levelAnnotation: 'Cross-Cutting Concerns', context: 'MediatR pipeline for automatic validation, logging, and performance metrics' }
    ]
  },
  {
    id: 'distributed-systems',
    index: '03',
    title: 'Distributed Systems',
    subtitle: 'Asynchronous event choreography & service mesh',
    architecturalRole: 'Decoupled service coordination across network boundaries with eventual consistency.',
    skills: [
      { name: 'Microservices Architecture', levelAnnotation: 'Autonomous Services', context: 'Database-per-service pattern, bounded contexts, independent deployment lifecycles', isCore: true },
      { name: 'RabbitMQ & MassTransit', levelAnnotation: 'Asynchronous Messaging', context: 'Topics, fanout exchanges, retry queues, consumer error fault handling', isCore: true },
      { name: 'Ocelot API Gateway', levelAnnotation: 'Edge Ingress Routing', context: 'Downstream reverse proxying, request aggregation, authentication offloading', isCore: true },
      { name: '.NET Aspire', levelAnnotation: 'Cloud-Ready Orchestration', context: 'Developer dashboard, service discovery, container composition, resource bindings', isCore: true },
      { name: 'Service Discovery', levelAnnotation: 'Dynamic Resolution', context: 'Client-side discovery, health-aware routing, DNS/container host resolution' },
      { name: 'Eventual Consistency', levelAnnotation: 'Distributed State', context: 'Compensating transactions, outbox pattern, idempotent message processing' }
    ]
  },
  {
    id: 'databases-data',
    index: '04',
    title: 'Databases & Data Management',
    subtitle: 'Polyglot persistence & storage trade-offs',
    architecturalRole: 'Selecting optimal storage engines matching domain query patterns and consistency guarantees.',
    skills: [
      { name: 'SQL Server', levelAnnotation: 'Relational ACID Core', context: 'Relational indexing, execution plans, constraints, complex transactional workflows', isCore: true },
      { name: 'Entity Framework Core', levelAnnotation: 'Full-Featured ORM', context: 'Code-first migrations, shadow properties, split queries, change tracker optimization', isCore: true },
      { name: 'PostgreSQL & Dapper', levelAnnotation: 'High-Throughput Micro-ORM', context: 'Raw parameterized SQL, connection pooling, low-overhead read performance', isCore: true },
      { name: 'MongoDB', levelAnnotation: 'Document Store', context: 'Flexible schema, BSON serialization, aggregation pipelines for catalog entities', isCore: true },
      { name: 'Redis', levelAnnotation: 'In-Memory Cache & Key-Value', context: 'Sub-millisecond cart caching, distributed locks, session persistence, TTL policies', isCore: true }
    ]
  },
  {
    id: 'security-identity',
    index: '05',
    title: 'Security & Identity',
    subtitle: 'Zero-trust verification & token governance',
    architecturalRole: 'Securing API perimeters, service-to-service calls, and user authorization lifecycles.',
    skills: [
      { name: 'JWT (JSON Web Tokens)', levelAnnotation: 'Stateless Claims', context: 'Signature validation, symmetric/asymmetric keys, token expiration, refresh token rotation', isCore: true },
      { name: 'OAuth2 & OpenID Connect', levelAnnotation: 'Federated Identity Specs', context: 'Authorization code flows, client credentials grant for machine-to-machine APIs', isCore: true },
      { name: 'Role-Based Access Control (RBAC)', levelAnnotation: 'Authorization Policies', context: 'Declarative policy authorization, claims transformation, resource-based handlers', isCore: true },
      { name: 'Duende IdentityServer', levelAnnotation: 'Centralized STS', context: 'OpenID Connect provider, centralized client and scope management, identity delegation' },
      { name: 'Email Verification & Security', levelAnnotation: 'User Verification Lifecycle', context: 'Cryptographic token generation, secure email confirmation workflows, password hashing' }
    ]
  },
  {
    id: 'devops-observability',
    index: '06',
    title: 'DevOps & Observability',
    subtitle: 'Telemetry correlation, containerization & reliability',
    architecturalRole: 'Providing visibility into runtime system behavior and reliable container deployments.',
    skills: [
      { name: 'Docker & Docker Compose', levelAnnotation: 'Containerization', context: 'Multi-stage builds, isolated network bridges, volume persistence, reproducible local stacks', isCore: true },
      { name: 'OpenTelemetry', levelAnnotation: 'Distributed Tracing', context: 'Trace context propagation across gRPC and HTTP hops, OTLP exporters', isCore: true },
      { name: 'Serilog', levelAnnotation: 'Structured Logging', context: 'Enrichment with CorrelationId, machine name, environment, JSON formatted log sinks', isCore: true },
      { name: 'Elasticsearch & Kibana', levelAnnotation: 'Log Aggregation & Search', context: 'Centralized indexing, fast full-text log search, error rate dashboards', isCore: true },
      { name: 'Health Checks', levelAnnotation: 'Probes & Readiness', context: 'Liveness and readiness endpoints, downstream dependency health verification', isCore: true }
    ]
  }
];
