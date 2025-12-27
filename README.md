# Kasparro Frontend

A production-ready Next.js frontend for Kasparro, an AI-native SEO & Brand Intelligence platform for AI-first search engines (ChatGPT, Gemini, Perplexity).

## 🎯 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home (/)
│   ├── about/page.tsx           # About page
│   ├── platform/page.tsx        # Platform explainer
│   └── app/                     # Dashboard routes (under /app)
│       ├── layout.tsx           # App layout (initializes brands)
│       ├── dashboard/page.tsx   # Brand dashboard
│       ├── audit/page.tsx       # Audit module viewer
│       └── architecture/page.tsx# System architecture
│
├── components/
│   ├── ui/                      # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Score.tsx
│   │
│   ├── layout/                  # Layout shells
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   │
│   ├── dashboard/               # Dashboard feature components
│   │   ├── BrandSelector.tsx
│   │   └── SnapshotCards.tsx
│   │
│   └── audit/                   # Audit feature components
│       ├── ModuleSidebar.tsx
│       └── ModuleDetail.tsx
│
├── types/                       # TypeScript interfaces
│   ├── audit.ts                # Audit & module types
│   └── platform.ts             # Platform & pipeline types
│
├── data/                        # Mocked JSON data
│   ├── brands.ts               # Brand list
│   ├── auditModules.ts         # Module data (7 modules × insights/issues/recs)
│   ├── snapshots.ts            # Snapshot scores
│   └── platform.ts             # Platform pipeline & context pack
│
├── store/                       # Zustand state management
│   └── auditStore.ts           # Shared state (selected brand, module)
│
├── globals.css                  # Global Tailwind styles
├── layout.tsx                   # Root layout wrapper
└── tsconfig.json               # TypeScript config
```

## 🏗️ Architecture Decisions

### Component Separation
- **UI Primitives** (`/components/ui`): Reusable, unstyled-but-themed buttons, cards, badges. No business logic.
- **Layout Components** (`/components/layout`): Header, Footer. Global structure.
- **Feature Components** (`/components/dashboard`, `/components/audit`): Domain logic (brand selection, module detail).
- **Pages** (`/app`): Route handlers. Minimal logic; mostly composition.

### State Management
- **Zustand** for lightweight, atomic state:
  - `selectedBrandId`: Currently selected brand
  - `selectedModuleId`: Currently selected audit module
  - `brands`: List of all brands (loaded once in `/app/app/layout.tsx`)
- Rationale: Small app, no complex async flows. Zustand is minimal and performant.

### Data Layer
- **Mocked JSON** in `/data`:
  - All dashboard content comes from structured data, not hard-coded JSX
  - Types defined in `/types`, data in `/data`
  - Easy to swap for API calls later (just replace the data loader)
- Example: Audit modules include insights, issues (with severity), and recommendations (with priority/impact)

### Styling
- **Tailwind CSS** for all styling
- **Custom CSS classes** in `globals.css` for repeated patterns (`.heading-lg`, `.container-app`, `.section-padding`)
- No component libraries; pure utility-first design
- Responsive by default (mobile-first)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📍 Routes

### Public Website
- `/` — Home. Hero, problem/solution, 7 modules, pipeline, CTA
- `/platform` — Product explainer. Pipeline stages, context pack, example input, outputs
- `/about` — Mission, philosophy, vision

### Dashboard (Mocked, No Auth)
- `/app/dashboard` — Brand selector, snapshot scores (AI Visibility, EEAT, Non-Branded Coverage)
- `/app/audit` — Core screen. Sidebar with 7 modules; detail view with score, insights, issues, recommendations
- `/app/architecture` — System architecture visualization

## 🎯 Features

### Data-Driven Content
- **Zero hard-coded JSX**. All dashboard content comes from mocked JSON in `/data`.
- Example: `auditModules.ts` contains 7 modules with scores, insights, issues (with severity), and recommendations (with priority/impact).
- Easy to scale: add more brands or modules by extending the data files.

### Typed Data Models
- Full TypeScript support across the app
- `audit.ts`: AuditModule, Issue, Recommendation, Brand, AuditSnapshot
- `platform.ts`: PipelineStage, ContextPack, AuditInput
- Type-safe everywhere; no `any` types

### Predictable State
- Zustand store centralizes selected brand & module
- Clear data flow: user clicks → store updates → components re-render
- Easy to debug and test

### Responsive & Accessible
- Mobile-first design with Tailwind
- Semantic HTML
- Accessible color contrast
- Clear visual hierarchy

### Clean Component API
- Components accept props, no internal state except for UI (clicks, hovers)
- Reusable across pages
- Easy to add props for customization

## 🛠️ Development Workflow

### Adding a New Brand
1. Add to `src/data/brands.ts`:
   ```typescript
   { id: 'brand-004', name: 'NewBrand', domain: 'newbrand.com', createdAt: '...' }
   ```
2. Add snapshot to `src/data/snapshots.ts`
3. Add audit modules to `src/data/auditModules.ts`

### Adding a New Audit Module
1. Extend the audit modules array in `src/data/auditModules.ts` for a brand
2. Define insights, issues, and recommendations in the data
3. No code changes needed—the UI will automatically display it

### Modifying the Dashboard Layout
- Dashboard structure is in `/app/app/dashboard/page.tsx`
- Components used: `BrandSelector`, `SnapshotCards`
- Add new cards or sections by creating new feature components in `/components/dashboard`

## 📊 Example Data Structure

All audit module data is structured like this:

```typescript
{
  id: 'module-01-content-alignment',
  name: 'Content Alignment',
  description: '...',
  icon: '📝',
  score: 78,
  maxScore: 100,
  status: 'warning',
  insights: ['...', '...'],
  issues: [
    {
      id: 'issue-1',
      severity: 'warning',
      title: '...',
      description: '...',
      affectedItems: ['...'],
    }
  ],
  recommendations: [
    {
      id: 'rec-1',
      title: '...',
      description: '...',
      priority: 'high',
      estimatedImpact: '...',
    }
  ],
  lastUpdated: '...',
}
```

## 🔄 State Flow

```
User selects brand
  ↓
useAuditStore.setSelectedBrand(brandId)
  ↓
store.selectedBrandId = brandId
  ↓
BrandSelector & page components re-render
  ↓
getAuditModules(brandId) loads the mocked modules
  ↓
UI displays module list & details
```

## 🚢 Deployment

Ready for Vercel or any Node.js host:

```bash
# Build
npm run build

# Start production server
npm start
```

## 📝 Key Tradeoffs

| Decision | Why | Tradeoff |
|----------|-----|----------|
| Zustand over Redux | Lightweight, simple | Less suited for very complex state |
| Mocked data | No backend dependency, easy to prototype | Need to swap for real API later |
| No UI kit | Full control, clean styling | More CSS to maintain |
| App Router | Modern Next.js, built-in SSR | Requires Node.js 18+ |
| Tailwind only | Consistent, utility-first | Learning curve if unfamiliar |

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Data**: Mocked JSON (easily swappable for API)

## 🧪 Testing & Quality

- TypeScript strict mode enabled
- No `any` types
- Consistent naming conventions
- Clear component boundaries
- No console warnings or errors

## 📖 Assumptions & Shortcuts

1. **No Authentication**: Assumes user is logged in. Dashboard visible to all.
2. **Mocked Data**: All data is hard-coded. In production, load from an API.
3. **Single Brand Page View**: One brand selected at a time. Could add comparison mode later.
4. **No Filters**: Audit modules shown in order. Could add filtering/sorting.
5. **No Real-Time Updates**: Data is static. Could add WebSocket updates for live audits.

---

Built with ❤️ for Kasparro. A production-grade frontend system, not a demo.
