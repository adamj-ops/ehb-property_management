# Property Management Platform Architecture

## Architecture Overview

This document defines the technical architecture for our property management platform, which combines the Ship framework's robust backend infrastructure with Circle's proven UX patterns adapted through Mantine UI components. The architecture is designed for scalability, maintainability, and exceptional user experience.

## System Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        A[Web Application - Next.js] --> B[Mobile Web App]
        A --> C[Desktop Web App]
    end
    
    subgraph "API Gateway Layer"
        D[Koa.js API Server] --> E[Authentication Middleware]
        D --> F[Rate Limiting]
        D --> G[Request Validation]
    end
    
    subgraph "Business Logic Layer"
        H[Work Order Service] --> I[Property Service]
        I --> J[Tenant Service]
        J --> K[Notification Service]
        K --> L[Analytics Service]
    end
    
    subgraph "Data Layer"
        M[(MongoDB - Primary Database)]
        N[(Redis - Cache & Sessions)]
        O[File Storage - S3 Compatible]
    end
    
    subgraph "External Services"
        P[Email Service - SendGrid]
        Q[SMS Service - Twilio]
        R[Push Notifications]
    end
    
    A --> D
    D --> H
    H --> M
    H --> N
    H --> O
    K --> P
    K --> Q
    K --> R
```

### Technology Stack

#### Frontend Stack
- **Framework**: Next.js 15.2.4 (App Router)
- **UI Library**: Mantine v7.x (adapted from Circle's shadcn/ui patterns)
- **State Management**: TanStack Query v5 for server state
- **Local State**: React Context + useReducer for client state
- **Styling**: CSS Modules + Mantine theme system
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React (matching Circle's icon system)
- **Animations**: Framer Motion (for Circle-inspired transitions)

#### Backend Stack
- **Framework**: Koa.js with TypeScript
- **Database**: MongoDB 6.x with Mongoose ODM
- **Cache**: Redis 7.x for sessions and data caching
- **Authentication**: JWT with refresh token rotation
- **File Storage**: Local/S3 compatible storage
- **Real-time**: Socket.io for live updates
- **Validation**: Joi for request validation
- **Logging**: Winston for structured logging

#### Infrastructure Stack
- **Deployment**: Digital Ocean Apps Platform
- **Infrastructure as Code**: Pulumi
- **CI/CD**: GitHub Actions
- **Monitoring**: Built-in logging + external monitoring
- **CDN**: CloudFlare for static assets
- **SSL**: Automatic certificate management

## Component Architecture

### Frontend Component Structure

```mermaid
graph TD
    A[App Layout] --> B[Navigation Sidebar]
    A --> C[Header Component]
    A --> D[Main Content Area]
    
    B --> E[Navigation Menu]
    B --> F[User Profile]
    B --> G[Quick Actions]
    
    C --> H[Search Bar]
    C --> I[Notifications]
    C --> J[User Menu]
    
    D --> K[Work Orders Module]
    D --> L[Properties Module]
    D --> M[Tenants Module]
    D --> N[Dashboard Module]
    
    K --> O[Work Order List]
    K --> P[Work Order Detail]
    K --> Q[Create Work Order]
    
    L --> R[Property List]
    L --> S[Property Detail]
    L --> T[Unit Management]
    
    M --> U[Tenant List]
    M --> V[Tenant Profile]
    M --> W[Lease Management]
    
    N --> X[Analytics Dashboard]
    N --> Y[Quick Stats]
    N --> Z[Recent Activity]
```

### Circle-to-Mantine Component Mapping

| Circle Component | Mantine Equivalent | Implementation Notes |
|---|---|---|
| `Button` | `Button` | Direct mapping with theme customization |
| `Input` | `TextInput` | Form input with validation integration |
| `Select` | `Select` | Dropdown with search capabilities |
| `Modal` | `Modal` | Dialog with overlay and animations |
| `Table` | `Table` | Data table with sorting and filtering |
| `Card` | `Card` | Content container with shadows |
| `Badge` | `Badge` | Status indicators with colors |
| `Avatar` | `Avatar` | User profile images |
| `Progress` | `Progress` | Loading and completion indicators |
| `Tabs` | `Tabs` | Navigation and content organization |
| `Sidebar` | `Navbar` | Navigation sidebar with collapsible design |
| `Popover` | `Popover` | Contextual information display |
| `Tooltip` | `Tooltip` | Hover information |
| `Checkbox` | `Checkbox` | Form controls |
| `Switch` | `Switch` | Toggle controls |

## Data Architecture

### Database Schema Design

#### Core Collections

```typescript
// Work Orders Collection (Circle's Issues equivalent)
interface WorkOrder {
  _id: ObjectId;
  identifier: string;        // WO-2025-001 format
  title: string;
  description?: string;
  status: WorkOrderStatus;
  priority: Priority;
  category: WorkOrderCategory;
  propertyId: ObjectId;
  unitId?: ObjectId;
  requestedBy: ObjectId;     // User ID
  assignedTo?: ObjectId;     // Staff/Vendor ID
  estimatedCost?: number;
  actualCost?: number;
  dueDate?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  attachments: Attachment[];
  comments: Comment[];
  rank: string;              // LexoRank for ordering
}

// Properties Collection (Circle's Projects equivalent)
interface Property {
  _id: ObjectId;
  name: string;
  address: string;
  type: PropertyType;
  status: PropertyStatus;
  ownerId: ObjectId;
  managerId: ObjectId;
  units: Unit[];
  amenities: string[];
  yearBuilt?: number;
  totalUnits: number;
  occupiedUnits: number;
  createdAt: Date;
  updatedAt: Date;
}

// Tenants Collection (Circle's Teams equivalent)
interface Tenant {
  _id: ObjectId;
  name: string;
  email: string;
  phone: string;
  properties: ObjectId[];
  leases: ObjectId[];
  status: TenantStatus;
  preferences: TenantPreferences;
  createdAt: Date;
  updatedAt: Date;
}

// Users Collection
interface User {
  _id: ObjectId;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  preferences: UserPreferences;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### Data Relationships

```mermaid
erDiagram
    USER ||--o{ WORK_ORDER : creates
    USER ||--o{ WORK_ORDER : assigned_to
    PROPERTY ||--o{ WORK_ORDER : contains
    PROPERTY ||--o{ UNIT : has
    PROPERTY ||--o{ TENANT : manages
    TENANT ||--o{ LEASE : has
    LEASE ||--|| UNIT : for
    WORK_ORDER ||--o{ COMMENT : has
    WORK_ORDER ||--o{ ATTACHMENT : has
    
    USER {
        ObjectId _id PK
        string email
        string password
        string firstName
        string lastName
        string role
        string avatar
        object preferences
        date lastLoginAt
        date createdAt
        date updatedAt
    }
    
    WORK_ORDER {
        ObjectId _id PK
        string identifier
        string title
        string description
        string status
        string priority
        string category
        ObjectId propertyId FK
        ObjectId unitId FK
        ObjectId requestedBy FK
        ObjectId assignedTo FK
        number estimatedCost
        number actualCost
        date dueDate
        date completedAt
        date createdAt
        date updatedAt
        array attachments
        array comments
        string rank
    }
    
    PROPERTY {
        ObjectId _id PK
        string name
        string address
        string type
        string status
        ObjectId ownerId FK
        ObjectId managerId FK
        array units
        array amenities
        number yearBuilt
        number totalUnits
        number occupiedUnits
        date createdAt
        date updatedAt
    }
    
    TENANT {
        ObjectId _id PK
        string name
        string email
        string phone
        array properties FK
        array leases FK
        string status
        object preferences
        date createdAt
        date updatedAt
    }
```

## API Architecture

### RESTful API Design

#### Base URL Structure
```
https://api.propertyflow.com/v1/
```

#### Core Endpoints

```typescript
// Authentication
POST   /auth/signup
POST   /auth/signin
POST   /auth/signout
POST   /auth/refresh
POST   /auth/forgot-password
POST   /auth/reset-password

// Work Orders
GET    /work-orders              // List work orders with filters
POST   /work-orders              // Create work order
GET    /work-orders/:id          // Get work order details
PUT    /work-orders/:id          // Update work order
DELETE /work-orders/:id          // Delete work order
POST   /work-orders/:id/comments // Add comment
POST   /work-orders/:id/assign   // Assign work order

// Properties
GET    /properties               // List properties
POST   /properties               // Create property
GET    /properties/:id           // Get property details
PUT    /properties/:id           // Update property
DELETE /properties/:id           // Delete property
GET    /properties/:id/units     // Get property units
POST   /properties/:id/units     // Add unit to property

// Tenants
GET    /tenants                  // List tenants
POST   /tenants                  // Create tenant
GET    /tenants/:id              // Get tenant details
PUT    /tenants/:id              // Update tenant
DELETE /tenants/:id              // Delete tenant
GET    /tenants/:id/leases       // Get tenant leases

// Dashboard
GET    /dashboard/overview       // Dashboard data
GET    /dashboard/analytics      // Analytics data
GET    /dashboard/notifications  // Recent notifications

// File Upload
POST   /upload/image             // Upload image
POST   /upload/document          // Upload document
```

### WebSocket Events

```typescript
// Real-time Events
interface SocketEvents {
  // Work Order Events
  'work-order:created': WorkOrder;
  'work-order:updated': WorkOrder;
  'work-order:assigned': { workOrderId: string; assignedTo: string };
  'work-order:status-changed': { workOrderId: string; status: string };
  
  // Comment Events
  'comment:added': Comment;
  
  // Notification Events
  'notification:new': Notification;
  
  // User Events
  'user:online': { userId: string };
  'user:offline': { userId: string };
}
```

## Security Architecture

### Authentication & Authorization

```mermaid
graph TD
    A[Client Request] --> B{Has Valid Token?}
    B -->|No| C[Return 401 Unauthorized]
    B -->|Yes| D[Verify JWT Token]
    D --> E{Token Valid?}
    E -->|No| C
    E -->|Yes| F[Check User Permissions]
    F --> G{Has Required Permission?}
    G -->|No| H[Return 403 Forbidden]
    G -->|Yes| I[Process Request]
    I --> J[Log Activity]
    J --> K[Return Response]
```

### Security Layers

1. **Transport Security**
   - TLS 1.3 for all communications
   - HSTS headers for HTTPS enforcement
   - Certificate pinning for mobile apps

2. **Authentication Security**
   - JWT with short expiration (15 minutes)
   - Refresh tokens with rotation
   - Multi-factor authentication support
   - Account lockout after failed attempts

3. **Authorization Security**
   - Role-based access control (RBAC)
   - Resource-level permissions
   - API rate limiting
   - Request validation and sanitization

4. **Data Security**
   - AES-256 encryption for sensitive data
   - Password hashing with Argon2
   - PII data anonymization options
   - Regular security audits

## Performance Architecture

### Caching Strategy

```mermaid
graph LR
    A[Client Request] --> B{In Browser Cache?}
    B -->|Yes| C[Return Cached Data]
    B -->|No| D[Check CDN Cache]
    D --> E{In CDN Cache?}
    E -->|Yes| F[Return CDN Data]
    E -->|No| G[Check Redis Cache]
    G --> H{In Redis Cache?}
    H -->|Yes| I[Return Redis Data]
    H -->|No| J[Query Database]
    J --> K[Store in Redis]
    K --> L[Store in CDN]
    L --> M[Store in Browser]
    M --> N[Return Data]
```

### Performance Optimizations

1. **Frontend Optimizations**
   - Code splitting and lazy loading
   - Image optimization and WebP support
   - Service worker for offline functionality
   - Virtual scrolling for large lists
   - Memoization for expensive computations

2. **Backend Optimizations**
   - Database query optimization
   - Redis caching for frequently accessed data
   - Connection pooling
   - Response compression (gzip)
   - API response pagination

3. **Infrastructure Optimizations**
   - CDN for static assets
   - Database indexing strategy
   - Load balancing
   - Auto-scaling based on demand
   - Monitoring and alerting

## Deployment Architecture

### Environment Strategy

```mermaid
graph TD
    A[Development] --> B[Staging]
    B --> C[Production]
    
    A --> D[Local MongoDB]
    A --> E[Local Redis]
    A --> F[Local File Storage]
    
    B --> G[Staging MongoDB]
    B --> H[Staging Redis]
    B --> I[Staging File Storage]
    
    C --> J[Production MongoDB]
    C --> K[Production Redis]
    C --> L[Production File Storage]
```

### CI/CD Pipeline

```yaml
# GitHub Actions Workflow
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '22'
      - name: Install dependencies
        run: pnpm install
      - name: Run tests
        run: pnpm test
      - name: Run linting
        run: pnpm lint
      - name: Run type checking
        run: pnpm type-check

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Digital Ocean
        run: pnpm deploy:production
```

## Monitoring and Observability

### Application Monitoring

```mermaid
graph TD
    A[Application] --> B[Logs]
    A --> C[Metrics]
    A --> D[Traces]
    
    B --> E[Winston Logger]
    C --> F[Custom Metrics]
    D --> G[Request Tracing]
    
    E --> H[Log Aggregation]
    F --> I[Metrics Collection]
    G --> J[Trace Analysis]
    
    H --> K[Dashboard]
    I --> K
    J --> K
```

### Key Metrics

1. **Application Metrics**
   - Request response times
   - Error rates by endpoint
   - Database query performance
   - Memory and CPU usage
   - Active user sessions

2. **Business Metrics**
   - Work orders created per day
   - Average resolution time
   - User engagement metrics
   - Feature adoption rates
   - Customer satisfaction scores

3. **Infrastructure Metrics**
   - Server uptime and availability
   - Database connection pool usage
   - Cache hit rates
   - CDN performance
   - SSL certificate status

## Scalability Considerations

### Horizontal Scaling Strategy

1. **Application Scaling**
   - Stateless application design
   - Load balancer distribution
   - Auto-scaling based on CPU/memory
   - Database connection pooling

2. **Database Scaling**
   - MongoDB replica sets
   - Read replicas for analytics
   - Sharding for large datasets
   - Index optimization

3. **Cache Scaling**
   - Redis cluster setup
   - Cache partitioning
   - Cache warming strategies
   - Cache invalidation patterns

### Performance Targets

- **Response Time**: <500ms for 95% of API requests
- **Throughput**: 1000+ requests per second
- **Availability**: 99.9% uptime
- **Scalability**: Support 10x user growth without architecture changes
- **Recovery**: <4 hours for disaster recovery

## Technology Decisions

### Framework Choices

1. **Next.js for Frontend**
   - **Rationale**: Excellent performance, SEO capabilities, and developer experience
   - **Benefits**: Server-side rendering, automatic code splitting, built-in optimization
   - **Trade-offs**: Learning curve for team, vendor lock-in to Vercel (mitigated by custom deployment)

2. **Koa.js for Backend**
   - **Rationale**: Lightweight, modern, and part of Ship framework
   - **Benefits**: Middleware-based architecture, async/await support, TypeScript friendly
   - **Trade-offs**: Smaller ecosystem than Express, team learning curve

3. **MongoDB for Database**
   - **Rationale**: Flexible schema, good performance, part of Ship framework
   - **Benefits**: Document-based storage, horizontal scaling, rich query language
   - **Trade-offs**: No ACID transactions across documents, eventual consistency

4. **Mantine for UI Components**
   - **Rationale**: Modern, accessible, and adaptable to Circle's design patterns
   - **Benefits**: Comprehensive component library, excellent TypeScript support, theme system
   - **Trade-offs**: Migration effort from Circle's shadcn/ui, potential styling conflicts

### Architecture Patterns

1. **Monolithic Backend with Modular Frontend**
   - **Rationale**: Simpler deployment and development for MVP
   - **Benefits**: Faster development, easier debugging, shared data models
   - **Trade-offs**: Potential scalability limits, single point of failure

2. **Event-Driven Architecture for Real-time Features**
   - **Rationale**: Efficient real-time updates and loose coupling
   - **Benefits**: Scalable real-time features, decoupled components
   - **Trade-offs**: Increased complexity, eventual consistency challenges

3. **API-First Design**
   - **Rationale**: Future mobile app support and third-party integrations
   - **Benefits**: Flexible client development, integration capabilities
   - **Trade-offs**: Additional API development overhead

This architecture provides a solid foundation for building a scalable, maintainable property management platform that combines Circle's proven UX patterns with robust backend infrastructure. The modular design allows for incremental development while maintaining high performance and user experience standards.
