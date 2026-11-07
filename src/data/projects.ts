import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'ecommerce-microservices',
    number: '01',
    title: 'Distributed E-Commerce Microservices Platform',
    tagline: 'Event-driven, polyglot persistence microservices ecosystem built with .NET 9 & Aspire',
    role: 'Backend Architect & Systems Engineer',
    description:
      'A production-grade distributed e-commerce system built around independently deployable services, with dedicated polyglot data stores and asynchronous event-driven communication via RabbitMQ and MassTransit.',
    architectureType: 'Microservices Architecture / Event-Driven / Polyglot Persistence',
    coreTech: [
      'C#',
      '.NET 9',
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'Dapper',
      'MongoDB',
      'Redis',
      'PostgreSQL',
      'SQL Server'
    ],
    infrastructure: [
      '.NET Aspire',
      'Ocelot API Gateway',
      'RabbitMQ / MassTransit',
      'gRPC',
      'Docker & Docker Compose',
      'Duende IdentityServer',
      'OpenTelemetry',
      'Elasticsearch & Kibana',
      'Serilog'
    ],
    patterns: [
      'CQRS with MediatR',
      'Event-Driven Choreography',
      'Database-per-Service',
      'API Gateway Pattern',
      'HTTP Resilience (Polly Retry & Circuit Breaker)',
      'Structured Health Checks'
    ],
    highlights: [
      'Engineered 4 independently deployable services with strict domain boundaries and dedicated persistence layers.',
      'Implemented async checkout workflow using MassTransit over RabbitMQ for decoupled order placement.',
      'Configured high-speed inter-service communication between Basket and Discount services using gRPC.',
      'Unified request routing, rate limiting, and token validation via Ocelot API Gateway with centralized telemetry through OpenTelemetry and .NET Aspire.'
    ],
    githubUrl: 'https://github.com/belsaied/E-CommerceMicroService', // Placeholder to be replaced if needed
    services: [
      {
        id: 'catalog-service',
        name: 'Catalog Service',
        role: 'Product Catalog & Inventory Read/Write',
        database: 'MongoDB',
        tech: ['.NET 9', 'ASP.NET Core Web API', 'MongoDB C# Driver', 'Repository Pattern'],
        communication: ['HTTP REST via Ocelot', 'RabbitMQ event publish (CatalogItemUpdated)'],
        port: ':5001',
        description:
          'Manages product metadata, catalog taxonomies, and rich schema-less attributes with fast document retrieval.',
        keyFeatures: [
          'Document store indexing for sub-10ms query times',
          'Optimistic concurrency checks on inventory stock updates',
          'Distributed pagination and projection queries'
        ]
      },
      {
        id: 'basket-service',
        name: 'Basket Service',
        role: 'Temporary Cart State & Distributed Cache',
        database: 'Redis (In-Memory Key-Value)',
        tech: ['.NET 9', 'StackExchange.Redis', 'gRPC Client', 'MassTransit'],
        communication: ['HTTP REST via Gateway', 'gRPC Client -> Discount Service', 'RabbitMQ publisher -> OrderCreated'],
        port: ':5002',
        description:
          'Provides transient shopping basket persistence with automatic TTL expiration and ultra-low latency checkout validation.',
        keyFeatures: [
          'Redis hash caching with atomic basket updates',
          'gRPC inter-service discount validation before checkout',
          'Publishes CheckoutEvent to RabbitMQ topic for order processing'
        ]
      },
      {
        id: 'discount-service',
        name: 'Discount Service',
        role: 'Coupon & Campaign Rule Engine',
        database: 'PostgreSQL + Dapper',
        tech: ['.NET 9', 'gRPC Server', 'Dapper Micro-ORM', 'PostgreSQL'],
        communication: ['gRPC Server (High throughput direct RPC)', 'HTTP Admin REST'],
        port: ':5003',
        description:
          'High-throughput coupon and promotional rule lookup built with PostgreSQL and lightweight Dapper for raw SQL speed.',
        keyFeatures: [
          'Native gRPC protocol buffers for binary inter-service messaging',
          'Dapper micro-ORM raw parameterized SQL execution',
          'Automated database migrations on startup'
        ]
      },
      {
        id: 'ordering-service',
        name: 'Ordering Service',
        role: 'Transactional Order Lifecycle & Fulfillment',
        database: 'SQL Server + Entity Framework Core',
        tech: ['.NET 9', 'EF Core', 'CQRS & MediatR', 'FluentValidation', 'MassTransit Consumer'],
        communication: ['RabbitMQ Consumer (BasketCheckoutConsumer)', 'HTTP REST via Gateway'],
        port: ':5004',
        description:
          'Core transactional domain handling order placement, state transitions, validation, and relational persistence.',
        keyFeatures: [
          'CQRS with MediatR command and query separation',
          'Idempotent RabbitMQ event consumption avoiding duplicate orders',
          'ACID transaction guarantees with SQL Server and EF Core migrations',
          'Domain events and MediatR pipeline behaviors for validation and logging'
        ]
      }
    ]
  },
  {
    id: 'hospital-management-system',
    number: '02',
    title: 'Hospital Management System API',
    tagline: 'Robust healthcare administration backend with strict role-based security & relational integrity',
    role: 'Backend API Engineer',
    description:
      'An ASP.NET Core backend API project developed to manage clinical operations, medical appointments, staff workflows, and patient records with granular role-based security, email confirmation, and audit-ready error handling.',
    architectureType: 'Clean Layered Architecture / Monolithic Web API',
    coreTech: [
      'C#',
      '.NET 9',
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'SQL Server',
      'ASP.NET Core Identity'
    ],
    infrastructure: [
      'Docker',
      'Swagger / OpenAPI',
      'SMTP Email Dispatcher',
      'Serilog Structured Logging'
    ],
    patterns: [
      'Clean Architecture / Repository Pattern',
      'Role-Based Access Control (RBAC)',
      'Global Exception Middleware (RFC 7807 Problem Details)',
      'DTO & AutoMapper Mappings',
      'Validation Pipeline'
    ],
    highlights: [
      'Engineered relational database schema in SQL Server with EF Core migrations, indexing foreign keys for medical records.',
      'Implemented secure JWT-based authentication with refresh tokens, email confirmation, and password reset flows.',
      'Built multi-tiered authorization enforcing role-based policies (Doctor, Admin, Receptionist, Patient).',
      'Architected centralized error-handling middleware that intercepts unhandled exceptions and outputs standard RFC 7807 problem details.',
      'Provided comprehensive OpenAPI / Swagger documentation with request-response schema contracts.'
    ],
    githubUrl: 'https://github.com/belsaied/Hospital_GradSolution' // Placeholder to be replaced if needed
  }
];
