export const ARCH_WIDTH = 900;
export const ARCH_HEIGHT = 430;
export const NODE_WIDTH = 150;
export const NODE_HEIGHT = 56;

export type ArchNode = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  detail: string;
};

export type ArchEdge = {
  from: string;
  to: string;
  label?: string;
};

export type ArchCategory = "API & Services" | "Data & Messaging" | "AI & Retrieval";

export type ArchitectureSystem = {
  id: string;
  title: string;
  short: string;
  category: ArchCategory;
  summary: string;
  notes: string[];
  nodes: ArchNode[];
  edges: ArchEdge[];
};

export const architectureCategories: ArchCategory[] = [
  "API & Services",
  "Data & Messaging",
  "AI & Retrieval",
];

export const architectureSystems: ArchitectureSystem[] = [
  {
    id: "rest-api",
    title: "REST API Architecture",
    short: "REST APIs",
    category: "API & Services",
    summary:
      "A predictable request path from client to durable data, with clear boundaries between transport, application logic, and persistence.",
    notes: [
      "Versioned, resource-oriented routes keep the public contract stable.",
      "Caching and repository boundaries stay behind the service layer.",
    ],
    nodes: [
      {
        id: "client",
        label: "Client",
        sub: "Web · Mobile",
        x: 24,
        y: 187,
        detail:
          "Web and mobile clients speak HTTPS. Responses are cache-aware and shaped consistently across surfaces.",
      },
      {
        id: "gateway",
        label: "API Gateway",
        sub: "Auth · Throttling",
        x: 198,
        y: 187,
        detail:
          "Terminates TLS, validates tokens, applies rate limits, and routes requests by version and resource.",
      },
      {
        id: "router",
        label: "Route Handler",
        sub: "Thin controllers",
        x: 372,
        y: 187,
        detail:
          "REST handlers parse the request, validate input, and delegate to domain services — no business logic in transport.",
      },
      {
        id: "service",
        label: "Service Layer",
        sub: "Business rules",
        x: 546,
        y: 187,
        detail:
          "Owns business rules and orchestration. Keeps controllers and SQL decoupled so logic stays testable.",
      },
      {
        id: "repository",
        label: "Repository",
        sub: "Encapsulated SQL",
        x: 720,
        y: 187,
        detail:
          "Repository abstractions isolate query logic, transactions, and data mapping behind a stable interface.",
      },
      {
        id: "redis",
        label: "Redis Cache",
        sub: "Hot-path reads",
        x: 546,
        y: 57,
        detail:
          "Serves hot reads and cached response fragments to reduce database pressure for repeat access patterns.",
      },
      {
        id: "postgres",
        label: "PostgreSQL",
        sub: "Source of truth",
        x: 720,
        y: 317,
        detail:
          "Durable source of truth with indexed schemas, transactional guarantees, and explainable query plans.",
      },
    ],
    edges: [
      { from: "client", to: "gateway", label: "HTTPS" },
      { from: "gateway", to: "router" },
      { from: "router", to: "service" },
      { from: "service", to: "repository" },
      { from: "repository", to: "postgres" },
      { from: "service", to: "redis", label: "cache" },
    ],
  },
  {
    id: "fastapi-app",
    title: "FastAPI Application Architecture",
    short: "FastAPI App",
    category: "API & Services",
    summary:
      "An async-first application shape built around dependency injection, boundary validation, and a clean service layer.",
    notes: [
      "Dependencies make auth, sessions, and configuration composable.",
      "Pydantic validation at the edge means services receive trusted input.",
    ],
    nodes: [
      {
        id: "request",
        label: "HTTP Request",
        sub: "ASGI event loop",
        x: 24,
        y: 187,
        detail:
          "The request enters an ASGI worker. Async I/O lets the process handle overlapping network and database waits efficiently.",
      },
      {
        id: "middleware",
        label: "Middleware",
        sub: "CORS · Auth · Logs",
        x: 198,
        y: 187,
        detail:
          "Cross-cutting concerns — CORS, authentication, request IDs, timing, logging — are applied before routing.",
      },
      {
        id: "router",
        label: "API Router",
        sub: "Versioned domains",
        x: 372,
        y: 187,
        detail:
          "Endpoints are grouped by domain and composed with dependencies. Handlers stay thin and declarative.",
      },
      {
        id: "schema",
        label: "Pydantic Schema",
        sub: "Validate & serialize",
        x: 372,
        y: 57,
        detail:
          "Request and response models validate shapes at the boundary, produce clear errors, and keep the API contract explicit.",
      },
      {
        id: "service",
        label: "Service Layer",
        sub: "Async business logic",
        x: 546,
        y: 187,
        detail:
          "Business operations live here, independent of HTTP. This is where transactions, orchestration, and domain rules are composed.",
      },
      {
        id: "database",
        label: "PostgreSQL · ORM",
        sub: "SQLAlchemy sessions",
        x: 720,
        y: 187,
        detail:
          "Sessions and transactions are scoped per request. Query design and indexes are treated as part of the application contract.",
      },
      {
        id: "tasks",
        label: "Background Tasks",
        sub: "Non-blocking work",
        x: 546,
        y: 317,
        detail:
          "Work that should not block the response — emails, indexing, enrichment — is pushed to background tasks or a message broker.",
      },
    ],
    edges: [
      { from: "request", to: "middleware" },
      { from: "middleware", to: "router" },
      { from: "router", to: "schema" },
      { from: "schema", to: "service" },
      { from: "service", to: "database" },
      { from: "service", to: "tasks" },
    ],
  },
  {
    id: "microservices",
    title: "Microservices Architecture",
    short: "Microservices",
    category: "API & Services",
    summary:
      "Domain-aligned services behind a single entry point, communicating through events where coupling would otherwise slow them down.",
    notes: [
      "Boundaries follow domain ownership, not just deployment units.",
      "Async events absorb spiky work without coupling service availability.",
    ],
    nodes: [
      {
        id: "client",
        label: "Client",
        sub: "Single entry point",
        x: 24,
        y: 187,
        detail:
          "Clients interact with one stable public surface while the service topology evolves behind the gateway.",
      },
      {
        id: "gateway",
        label: "API Gateway",
        sub: "Routing · Policy",
        x: 198,
        y: 187,
        detail:
          "Central routing, authentication enforcement, request policy, and service discovery. Cross-cutting concerns live here.",
      },
      {
        id: "auth",
        label: "Auth Service",
        sub: "Identity · Tokens",
        x: 372,
        y: 57,
        detail:
          "Owns identity, sessions, and token issuance. Keeps security logic isolated and independently scalable.",
      },
      {
        id: "catalog",
        label: "Catalog Service",
        sub: "Core domain",
        x: 372,
        y: 187,
        detail:
          "Owns book and content domain operations with its own data model and release cadence.",
      },
      {
        id: "search",
        label: "Search Service",
        sub: "Discovery · Index",
        x: 372,
        y: 317,
        detail:
          "Owns indexing and discovery queries. Isolating search lets retrieval scale without freezing the core domain.",
      },
      {
        id: "kafka",
        label: "Event Bus",
        sub: "Kafka · Async",
        x: 546,
        y: 187,
        detail:
          "Service-to-service events decouple producers from consumers. Failures are isolated and work can be replayed.",
      },
      {
        id: "workers",
        label: "Event Workers",
        sub: "Index · Notify · Sync",
        x: 720,
        y: 57,
        detail:
          "Consumers handle indexing, notifications, and synchronization outside the request path, with retries and idempotency.",
      },
      {
        id: "data",
        label: "Data Layer",
        sub: "Owned per service",
        x: 720,
        y: 317,
        detail:
          "Each service owns its persistence choices. Cross-service reads happen through APIs or events — never shared tables.",
      },
    ],
    edges: [
      { from: "client", to: "gateway" },
      { from: "gateway", to: "auth" },
      { from: "gateway", to: "catalog" },
      { from: "gateway", to: "search" },
      { from: "catalog", to: "kafka" },
      { from: "search", to: "kafka" },
      { from: "kafka", to: "workers" },
      { from: "workers", to: "data" },
    ],
  },
  {
    id: "multi-tenant",
    title: "Multi-Tenant SaaS Architecture",
    short: "Multi-Tenant SaaS",
    category: "API & Services",
    summary:
      "A shared application surface with tenant identity propagated through every layer, and isolation enforced at both application and data boundaries.",
    notes: [
      "Tenant context is propagated explicitly, never inferred inside services.",
      "Isolation must be enforced in both application code and the database.",
    ],
    nodes: [
      {
        id: "admin",
        label: "Tenant Admin",
        sub: "Users · Roles",
        x: 24,
        y: 57,
        detail:
          "Tenant administrators manage users, roles, and configuration within the boundaries of their organization.",
      },
      {
        id: "enduser",
        label: "Tenant User",
        sub: "Product access",
        x: 24,
        y: 317,
        detail:
          "End users interact with the shared product while only ever seeing data scoped to their tenant.",
      },
      {
        id: "resolver",
        label: "Tenant Resolver",
        sub: "Context boundary",
        x: 198,
        y: 187,
        detail:
          "Extracts tenant identity from the authenticated session or request context and attaches it to every downstream operation.",
      },
      {
        id: "auth",
        label: "Auth & RBAC",
        sub: "Scoped permissions",
        x: 372,
        y: 187,
        detail:
          "Authenticates users and enforces role-based permissions within the resolved tenant boundary.",
      },
      {
        id: "services",
        label: "Tenant Services",
        sub: "Scoped operations",
        x: 546,
        y: 187,
        detail:
          "Application services receive tenant context explicitly. Every query and cache key is scoped by design.",
      },
      {
        id: "control",
        label: "Control Plane",
        sub: "Provisioning",
        x: 546,
        y: 317,
        detail:
          "Tenant lifecycle, configuration, and isolation settings are managed by a separate provisioning plane.",
      },
      {
        id: "postgres",
        label: "PostgreSQL · RLS",
        sub: "Tenant-scoped data",
        x: 720,
        y: 57,
        detail:
          "Row-level security and tenant-scoped indexes guard data at the database layer — not only in application code.",
      },
      {
        id: "redis",
        label: "Redis Namespaces",
        sub: "Isolated cache keys",
        x: 720,
        y: 317,
        detail:
          "Namespaced keys prevent cache collisions and accidental cross-tenant reads or invalidation.",
      },
    ],
    edges: [
      { from: "admin", to: "resolver" },
      { from: "enduser", to: "resolver" },
      { from: "resolver", to: "auth" },
      { from: "auth", to: "services" },
      { from: "control", to: "resolver", label: "provision" },
      { from: "services", to: "postgres" },
      { from: "services", to: "redis" },
    ],
  },
  {
    id: "event-driven",
    title: "Event-Driven Architecture",
    short: "Event-Driven",
    category: "Data & Messaging",
    summary:
      "State changes become events. Producers move on, consumers react, and the transaction boundary stays honest through an outbox.",
    notes: [
      "The transactional outbox keeps state changes and published events consistent.",
      "Consumers are idempotent; poison messages do not block the queue.",
    ],
    nodes: [
      {
        id: "producer",
        label: "Producer Service",
        sub: "State change",
        x: 24,
        y: 187,
        detail:
          "A domain service performs its primary operation and records the intent to publish within the same transaction.",
      },
      {
        id: "outbox",
        label: "Transactional Outbox",
        sub: "Atomic persistence",
        x: 198,
        y: 187,
        detail:
          "The outbox pattern prevents the classic failure mode where a database commit succeeds but the event publish is lost.",
      },
      {
        id: "kafka",
        label: "Kafka Topics",
        sub: "Durable log",
        x: 372,
        y: 187,
        detail:
          "Events are durably logged and partitioned. Replayability makes recovery and new consumers much easier.",
      },
      {
        id: "consumers",
        label: "Consumer Groups",
        sub: "Independent scaling",
        x: 546,
        y: 187,
        detail:
          "Each service consumes at its own pace. Consumer groups distribute partitions and isolate lag between domains.",
      },
      {
        id: "handlers",
        label: "Event Handlers",
        sub: "Idempotent work",
        x: 720,
        y: 187,
        detail:
          "Handlers apply side effects idempotently, using event IDs and deduplication to tolerate redelivery.",
      },
      {
        id: "data",
        label: "Downstream Systems",
        sub: "DB · Search · Notify",
        x: 720,
        y: 317,
        detail:
          "Indexes, notifications, and derived stores react to events asynchronously and can be rebuilt from the log.",
      },
      {
        id: "dlq",
        label: "Dead Letter Queue",
        sub: "Isolation & replay",
        x: 372,
        y: 317,
        detail:
          "Malformed or repeatedly failing events are parked for inspection instead of blocking healthy message flow.",
      },
    ],
    edges: [
      { from: "producer", to: "outbox" },
      { from: "outbox", to: "kafka" },
      { from: "kafka", to: "consumers" },
      { from: "consumers", to: "handlers" },
      { from: "handlers", to: "data" },
      { from: "kafka", to: "dlq", label: "failures" },
    ],
  },
  {
    id: "redis-caching",
    title: "Redis Caching",
    short: "Redis Caching",
    category: "Data & Messaging",
    summary:
      "A read-through cache for expensive or repeated work, with deliberate invalidation and the database remaining authoritative.",
    notes: [
      "Cache keys encode tenant, locale, and resource version.",
      "Cached data is disposable — never the source of truth.",
    ],
    nodes: [
      {
        id: "request",
        label: "Application Request",
        sub: "Read path",
        x: 24,
        y: 187,
        detail:
          "A request enters the application. The cache is consulted before the database for eligible read paths.",
      },
      {
        id: "lookup",
        label: "Cache Lookup",
        sub: "Key strategy",
        x: 198,
        y: 187,
        detail:
          "Keys are designed around access patterns, with versioning and tenant scoping so invalid data is never served.",
      },
      {
        id: "redis",
        label: "Redis",
        sub: "In-memory cache",
        x: 372,
        y: 57,
        detail:
          "Sub-millisecond reads for hot keys. TTLs bound staleness and protect memory under unpredictable load.",
      },
      {
        id: "postgres",
        label: "PostgreSQL",
        sub: "Authoritative",
        x: 372,
        y: 317,
        detail:
          "The database remains authoritative. On a miss, the query runs with the same care as any uncached path.",
      },
      {
        id: "populate",
        label: "Cache Population",
        sub: "Read-through",
        x: 546,
        y: 187,
        detail:
          "Fresh results are written back with an appropriate TTL. Serialization is explicit and versioned.",
      },
      {
        id: "invalidation",
        label: "Invalidation",
        sub: "Events · TTL · Writes",
        x: 720,
        y: 57,
        detail:
          "Writes invalidate or refresh affected keys. Events, TTLs, and versioned keys keep the cache honest.",
      },
    ],
    edges: [
      { from: "request", to: "lookup" },
      { from: "lookup", to: "redis", label: "HIT" },
      { from: "lookup", to: "postgres", label: "MISS" },
      { from: "postgres", to: "populate" },
      { from: "populate", to: "redis", label: "SET" },
      { from: "invalidation", to: "redis", label: "evict" },
    ],
  },
  {
    id: "kafka-messaging",
    title: "Kafka Messaging",
    short: "Kafka Messaging",
    category: "Data & Messaging",
    summary:
      "A durable, partitioned log that lets independent consumer groups process the same events for different downstream needs.",
    notes: [
      "Partition keys preserve ordering per entity.",
      "Consumer groups scale independently; retries and dead letters protect progress.",
    ],
    nodes: [
      {
        id: "producers",
        label: "Producer Services",
        sub: "Publish events",
        x: 24,
        y: 187,
        detail:
          "Domain services publish facts and intents. Partition keys are chosen so related events preserve order.",
      },
      {
        id: "topic",
        label: "Topic · Partitions",
        sub: "Durable ordered log",
        x: 240,
        y: 187,
        detail:
          "Topics are partitioned for parallelism while retaining ordering within a partition. Retention makes replay possible.",
      },
      {
        id: "group-a",
        label: "Consumer Group A",
        sub: "Indexing",
        x: 456,
        y: 57,
        detail:
          "One consumer group maintains search indexes. It can lag or scale independently without affecting other consumers.",
      },
      {
        id: "group-b",
        label: "Consumer Group B",
        sub: "Notifications",
        x: 456,
        y: 317,
        detail:
          "Another group handles notifications. Each group tracks its own offsets and progresses at its own pace.",
      },
      {
        id: "stores",
        label: "Search · PostgreSQL",
        sub: "Derived stores",
        x: 672,
        y: 57,
        detail:
          "Indexes and derived tables are updated asynchronously. They can be rebuilt from events when needed.",
      },
      {
        id: "delivery",
        label: "Delivery Workers",
        sub: "Outbound channels",
        x: 672,
        y: 317,
        detail:
          "Delivery workers handle external channels with retries, rate limits, and idempotency around each side effect.",
      },
    ],
    edges: [
      { from: "producers", to: "topic" },
      { from: "topic", to: "group-a" },
      { from: "topic", to: "group-b" },
      { from: "group-a", to: "stores" },
      { from: "group-b", to: "delivery" },
    ],
  },
  {
    id: "postgresql",
    title: "PostgreSQL Database Architecture",
    short: "PostgreSQL",
    category: "Data & Messaging",
    summary:
      "Pooled connections, a single write authority, and read paths that scale without compromising transactional integrity.",
    notes: [
      "Index strategy follows observed query plans, not guesses.",
      "Transactions stay short; expensive analytics do not compete with writes.",
    ],
    nodes: [
      {
        id: "services",
        label: "Service Tier",
        sub: "Application queries",
        x: 24,
        y: 187,
        detail:
          "Application services issue parameterized queries. Query shape and frequency drive schema and index decisions.",
      },
      {
        id: "pooler",
        label: "Connection Pooler",
        sub: "PgBouncer",
        x: 240,
        y: 187,
        detail:
          "A pooler bounds concurrent database connections so traffic spikes do not overwhelm the primary.",
      },
      {
        id: "primary",
        label: "PostgreSQL Primary",
        sub: "Writes · Transactions",
        x: 456,
        y: 187,
        detail:
          "The primary owns writes and transactional guarantees. Indexes, constraints, and query plans are reviewed against real workloads.",
      },
      {
        id: "replica",
        label: "Read Replica",
        sub: "Read scaling",
        x: 672,
        y: 57,
        detail:
          "Read replicas absorb read-heavy paths while keeping write traffic focused on the primary.",
      },
      {
        id: "wal",
        label: "WAL Archive",
        sub: "Backups · Recovery",
        x: 672,
        y: 317,
        detail:
          "Write-ahead log archiving enables point-in-time recovery and durable backups. Recovery is designed before it is needed.",
      },
    ],
    edges: [
      { from: "services", to: "pooler" },
      { from: "pooler", to: "primary" },
      { from: "primary", to: "replica", label: "reads" },
      { from: "primary", to: "wal", label: "WAL" },
    ],
  },
  {
    id: "rag",
    title: "RAG Architecture",
    short: "RAG Pipeline",
    category: "AI & Retrieval",
    summary:
      "Retrieval grounds generation. The pipeline keeps the model close to evidence instead of relying on parametric memory.",
    notes: [
      "Retrieval quality is measured separately from answer quality.",
      "Access control and source metadata travel with every chunk.",
    ],
    nodes: [
      {
        id: "query",
        label: "User Query",
        sub: "Intent · Filters",
        x: 24,
        y: 187,
        detail:
          "The query is interpreted alongside filters such as language, tenant, and collection access before retrieval begins.",
      },
      {
        id: "embedding",
        label: "Embedding Model",
        sub: "Dense representation",
        x: 198,
        y: 57,
        detail:
          "The query becomes a vector in the same semantic space as the indexed content, enabling meaning-based matching.",
      },
      {
        id: "vector",
        label: "Vector Index",
        sub: "Semantic candidates",
        x: 372,
        y: 57,
        detail:
          "Approximate nearest-neighbour search retrieves a candidate set. Metadata filters enforce permissions and scope.",
      },
      {
        id: "retrieval",
        label: "Context Retrieval",
        sub: "Rerank · Assemble",
        x: 546,
        y: 187,
        detail:
          "Candidates are reranked, deduplicated, and assembled into a bounded context window. Quality here decides answer quality.",
      },
      {
        id: "llm",
        label: "LLM",
        sub: "Grounded generation",
        x: 720,
        y: 187,
        detail:
          "The model answers using retrieved evidence under explicit instructions, with output shape and guardrails enforced.",
      },
      {
        id: "response",
        label: "Cited Answer",
        sub: "Sources · Metadata",
        x: 720,
        y: 317,
        detail:
          "Responses include supporting references. Logs and evaluation feedback expose retrieval gaps and faithfulness issues.",
      },
    ],
    edges: [
      { from: "query", to: "embedding", label: "text" },
      { from: "embedding", to: "vector", label: "k-NN" },
      { from: "vector", to: "retrieval", label: "top-k" },
      { from: "retrieval", to: "llm", label: "context" },
      { from: "llm", to: "response", label: "grounded" },
    ],
  },
  {
    id: "semantic-search",
    title: "Semantic Search",
    short: "Semantic Search",
    category: "AI & Retrieval",
    summary:
      "Dense and lexical retrieval combined — semantic recall for intent, keyword precision for exact entities and titles.",
    notes: [
      "Hybrid ranking handles both conceptual and exact-match queries.",
      "Language handling and filters are applied before ranking noise can grow.",
    ],
    nodes: [
      {
        id: "query",
        label: "User Query",
        sub: "Natural language",
        x: 24,
        y: 187,
        detail:
          "Queries arrive in natural language, often with typos, mixed languages, and intent that literal search misses.",
      },
      {
        id: "processor",
        label: "Query Processor",
        sub: "Normalize · Expand",
        x: 198,
        y: 187,
        detail:
          "Normalization, language handling, and optional query expansion prepare the input for both retrieval strategies.",
      },
      {
        id: "embed",
        label: "Embedding Index",
        sub: "Dense vectors",
        x: 372,
        y: 57,
        detail:
          "Dense retrieval captures paraphrases and conceptual similarity, even when the exact words do not match.",
      },
      {
        id: "bm25",
        label: "Lexical Index",
        sub: "Terms · Entities",
        x: 372,
        y: 317,
        detail:
          "Lexical retrieval preserves precision for titles, names, and identifiers where exact terms matter.",
      },
      {
        id: "hybrid",
        label: "Hybrid Retriever",
        sub: "Dense + lexical",
        x: 546,
        y: 187,
        detail:
          "Results from both indexes are merged, with weights tuned to the domain and query shape.",
      },
      {
        id: "rank",
        label: "Ranking Layer",
        sub: "Relevance signals",
        x: 720,
        y: 57,
        detail:
          "Reranking combines relevance, metadata, recency, and access rules before a final result set is produced.",
      },
      {
        id: "results",
        label: "Ranked Results",
        sub: "Snippets · Facets",
        x: 720,
        y: 317,
        detail:
          "Results return with highlighted snippets, facets, and metadata so users can judge relevance quickly.",
      },
    ],
    edges: [
      { from: "query", to: "processor" },
      { from: "processor", to: "embed", label: "dense" },
      { from: "processor", to: "bm25", label: "lexical" },
      { from: "embed", to: "hybrid" },
      { from: "bm25", to: "hybrid" },
      { from: "hybrid", to: "rank", label: "fuse" },
      { from: "rank", to: "results" },
    ],
  },
];
