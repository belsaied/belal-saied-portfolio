import type { FAQItem } from '../types';

export const faqItems: FAQItem[] = [
  {
    category: 'Profile',
    question: 'Who is Belal Saied?',
    shortAnswer:
      'Belal Saied is a .NET Backend Engineer based in Cairo, Egypt, specializing in distributed systems, scalable architectures, and clean backend APIs.',
    detailedAnswer:
      'Belal Saied is a professional .NET Backend Engineer with a strong focus on distributed architectures, microservices, and high-performance backend systems. He designs and implements resilient backend software using C#, .NET 9/10, ASP.NET Core, and modern data persistence and messaging technologies.'
  },
  {
    category: 'Architecture',
    question: 'What does Belal specialize in?',
    shortAnswer:
      'Belal specializes in scalable backend architecture, microservices decomposition, asynchronous event messaging, and clean maintainable code.',
    detailedAnswer:
      'His core specialization encompasses Clean Architecture, Onion Architecture, CQRS with MediatR, distributed messaging via RabbitMQ and MassTransit, high-speed RPC with gRPC, and API gateway routing with Ocelot. He builds fault-tolerant systems using Polly HTTP resilience policies, OpenTelemetry distributed tracing, and polyglot persistence.'
  },
  {
    category: 'Stack',
    question: 'What technologies does he work with?',
    shortAnswer:
      'C#, .NET 9/10, ASP.NET Core Web API, EF Core, SQL Server, PostgreSQL, MongoDB, Redis, RabbitMQ, Docker, and OpenTelemetry.',
    detailedAnswer:
      'Belal works with C#, .NET 9 and 10, ASP.NET Core Web API, Entity Framework Core, Dapper, SQL Server, PostgreSQL, MongoDB, Redis, RabbitMQ, MassTransit, gRPC, Ocelot API Gateway, .NET Aspire, Docker, Docker Compose, JWT, OAuth2, OpenID Connect, Duende IdentityServer, OpenTelemetry, Serilog, Elasticsearch, and Kibana.'
  },
  {
    category: 'Projects',
    question: 'What is his microservices project?',
    shortAnswer:
      'A distributed e-commerce microservices platform featuring 4 autonomous services with dedicated databases and event-driven communication.',
    detailedAnswer:
      'The project is a distributed e-commerce architecture comprising four core services: Catalog Service (MongoDB for flexible schema), Basket Service (Redis for high-speed cart caching), Discount Service (PostgreSQL and Dapper with gRPC), and Ordering Service (SQL Server and EF Core with CQRS & MediatR). It integrates .NET Aspire, Ocelot API Gateway, RabbitMQ with MassTransit for asynchronous event choreography, Duende IdentityServer, OpenTelemetry tracing, and Docker Compose orchestration.'
  },
  {
    category: 'Projects',
    question: 'What is his Hospital Management System project?',
    shortAnswer:
      'An ASP.NET Core backend Web API developed for healthcare administration with role-based security, relational integrity, and audit logging.',
    detailedAnswer:
      'The Hospital Management System is an ASP.NET Core Web API designed for medical appointment scheduling, patient records, and clinical staff management. It features JWT authentication with refresh tokens, email confirmation, granular role-based access control (Admin, Doctor, Receptionist, Patient), Entity Framework Core with SQL Server, centralized RFC 7807 problem details exception handling, and OpenAPI/Swagger documentation.'
  }
];
