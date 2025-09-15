# Technical Specifications

## Circle Adaptation Strategy

### Overview
We're adapting the [Circle project management interface](https://github.com/ln-dev7/circle.git) (Linear-inspired) to create a property management platform using the Ship framework. This hybrid approach leverages Circle's proven UX patterns with Ship's robust backend infrastructure.

### Technology Alignment

| Component | Circle Stack | Our Stack | Adaptation Strategy |
|---|---|---|---|
| **Frontend** | Next.js + shadcn/ui + Tailwind | Next.js + Mantine + CSS Modules | Recreate Circle's layouts using Mantine components |
| **State** | Zustand | TanStack Query | Use TanStack Query for server state management |
| **Forms** | React Hook Form | React Hook Form + Zod | Maintain form patterns, add Zod validation |
| **Styling** | Tailwind CSS | Mantine themes | Map Circle's design tokens to Mantine theme |
| **Backend** | Mock data | Koa.js + MongoDB | Build real API endpoints |
| **Auth** | Mock | JWT + Sessions | Implement real authentication |

### Key Adaptations

#### 1. UI Component Mapping
```typescript
// Circle's shadcn/ui → Our Mantine equivalents
Circle Button → Mantine Button
Circle Input → Mantine TextInput  
Circle Select → Mantine Select
Circle Table → Mantine Table
Circle Modal → Mantine Modal
Circle Sidebar → Mantine Navbar
Circle Header → Mantine Header
```

#### 2. Feature Domain Mapping
```typescript
// Circle → Property Management
interface CircleIssue → WorkOrder {
  id: string
  title: string
  description: string
  status: 'open' | 'in_progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  assignee: User
  labels: string[]
  comments: Comment[]
}

interface CircleProject → PropertyPortfolio {
  id: string
  name: string
  description: string
  issues: WorkOrder[]
  members: User[]
}

interface CircleTeam → PropertyTeam {
  id: string
  name: string
  members: User[]
  projects: PropertyPortfolio[]
}
```

#### 3. Navigation Structure
```typescript
// Circle's navigation → Our property management navigation
const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
  { name: 'Work Orders', href: '/work-orders', icon: 'ticket' }, // Circle's "Issues"
  { name: 'Properties', href: '/properties', icon: 'building' }, // Circle's "Projects"
  { name: 'Tenants', href: '/tenants', icon: 'users' }, // Circle's "Teams"
  { name: 'Leases', href: '/leases', icon: 'contract' },
  { name: 'Reports', href: '/reports', icon: 'chart' },
]
```

### Implementation Phases

#### Phase 1: Foundation (Current)
- ✅ Fix database dependencies (MongoDB + Redis)
- ✅ Create documentation structure
- ✅ Set up architecture planning
- 🏗️ Clone Circle for reference
- 🏗️ Analyze Circle's component structure

#### Phase 2: UI Foundation
- Create base layout components inspired by Circle
- Implement navigation structure
- Set up Mantine theme matching Circle's design
- Create responsive sidebar and header

#### Phase 3: Core Features
- **Work Orders** (Circle's Issues)
  - List view with filters and sorting
  - Detail view with comments and attachments
  - Create/edit forms
  - Status management
- **Properties** (Circle's Projects)
  - Portfolio management
  - Property details
  - Unit management
- **Tenants** (Circle's Teams)
  - Tenant profiles
  - Contact management
  - Role assignments

#### Phase 4: Advanced Features
- Real-time updates via WebSocket
- File uploads and attachments
- Email notifications
- Advanced reporting
- Mobile responsiveness

### Code Organization

#### Frontend Structure (Next.js App Router)
```
apps/web/src/
├── app/                    # App Router pages
│   ├── (dashboard)/       # Dashboard routes
│   ├── work-orders/       # Work order management
│   ├── properties/        # Property management
│   ├── tenants/          # Tenant management
│   └── reports/          # Reporting
├── components/            # Reusable components
│   ├── ui/               # Base UI components (Mantine)
│   ├── forms/            # Form components
│   ├── tables/           # Table components
│   └── layout/           # Layout components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and configurations
└── types/                # TypeScript type definitions
```

#### Backend Structure (Koa.js)
```
apps/api/src/
├── modules/              # Feature modules
│   ├── work-orders/     # Work order management
│   ├── properties/      # Property management
│   ├── tenants/         # Tenant management
│   └── leases/          # Lease management
├── services/            # Business logic
├── routes/              # API routes
├── middlewares/         # Express middlewares
└── types/               # TypeScript types
```

### Database Schema

#### Core Collections
```typescript
// Work Orders (Circle's Issues)
interface WorkOrder {
  _id: ObjectId
  title: string
  description: string
  status: 'open' | 'in_progress' | 'completed' | 'closed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  category: string
  propertyId: ObjectId
  requestedBy: ObjectId
  assignedTo?: ObjectId
  dueDate?: Date
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
}

// Properties (Circle's Projects)
interface Property {
  _id: ObjectId
  name: string
  address: string
  type: 'apartment' | 'house' | 'commercial'
  portfolioId: ObjectId
  units: Unit[]
  status: 'active' | 'inactive'
  createdAt: Date
  updatedAt: Date
}

// Tenants (Circle's Teams)
interface Tenant {
  _id: ObjectId
  name: string
  email: string
  phone: string
  properties: ObjectId[]
  leases: ObjectId[]
  status: 'active' | 'inactive'
  createdAt: Date
  updatedAt: Date
}
```

### API Endpoints

#### Work Orders API
```typescript
GET    /api/work-orders           # List work orders
POST   /api/work-orders           # Create work order
GET    /api/work-orders/:id       # Get work order details
PUT    /api/work-orders/:id       # Update work order
DELETE /api/work-orders/:id       # Delete work order
POST   /api/work-orders/:id/comments # Add comment
```

#### Properties API
```typescript
GET    /api/properties            # List properties
POST   /api/properties            # Create property
GET    /api/properties/:id        # Get property details
PUT    /api/properties/:id        # Update property
DELETE /api/properties/:id        # Delete property
```

### Development Guidelines

#### 1. Component Development
- Use Mantine components as base
- Follow Circle's design patterns
- Maintain responsive design
- Implement proper loading states
- Add error handling

#### 2. State Management
- Use TanStack Query for server state
- Keep local state minimal
- Implement optimistic updates
- Handle offline scenarios

#### 3. Form Handling
- Use React Hook Form for all forms
- Validate with Zod schemas
- Provide clear error messages
- Implement proper loading states

#### 4. API Integration
- Use typed API clients
- Implement proper error handling
- Add request/response logging
- Handle authentication

### Performance Considerations

#### Frontend
- Implement code splitting
- Use React.memo for expensive components
- Optimize images and assets
- Implement virtual scrolling for large lists

#### Backend
- Add database indexes
- Implement caching strategies
- Use pagination for large datasets
- Optimize database queries

### Security

#### Authentication
- JWT tokens with refresh mechanism
- Role-based access control
- Session management
- Password hashing with Argon2

#### Authorization
- Resource-level permissions
- API endpoint protection
- Input validation
- SQL injection prevention

### Testing Strategy

#### Frontend
- Unit tests for components
- Integration tests for features
- E2E tests for critical flows
- Visual regression testing

#### Backend
- Unit tests for services
- Integration tests for APIs
- Database tests
- Performance tests

### Deployment

#### Development
- Local MongoDB and Redis
- Hot reloading enabled
- Debug logging enabled

#### Production
- Digital Ocean Apps deployment
- MongoDB Atlas database
- Redis Cloud cache
- CDN for static assets
