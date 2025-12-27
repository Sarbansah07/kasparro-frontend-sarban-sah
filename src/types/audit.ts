export interface AuditModule {
  id: string
  name: string
  description: string
  icon: string
  score: number
  maxScore: number
  status: 'healthy' | 'warning' | 'critical'
  insights: string[]
  issues: Issue[]
  recommendations: Recommendation[]
  lastUpdated: string
}

export interface Issue {
  id: string
  severity: 'critical' | 'warning' | 'info'
  title: string
  description: string
  affectedItems: string[]
}

export interface Recommendation {
  id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  estimatedImpact: string
}

export interface Brand {
  id: string
  name: string
  domain: string
  logo?: string
  createdAt: string
}

export interface AuditSnapshot {
  id: string
  brandId: string
  timestamp: string
  modules: AuditModule[]
  aiVisibilityScore: number
  eeatScore: number
  nonBrandedCoverage: number
}
