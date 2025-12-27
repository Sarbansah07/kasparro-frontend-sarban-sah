import { AuditSnapshot } from '@/types/audit'

export const MOCKED_SNAPSHOTS: Record<string, AuditSnapshot> = {
  'brand-001': {
    id: 'snapshot-001',
    brandId: 'brand-001',
    timestamp: '2024-01-20T10:00:00Z',
    modules: [],
    aiVisibilityScore: 72,
    eeatScore: 65,
    nonBrandedCoverage: 58,
  },
  'brand-002': {
    id: 'snapshot-002',
    brandId: 'brand-002',
    timestamp: '2024-01-18T14:30:00Z',
    modules: [],
    aiVisibilityScore: 81,
    eeatScore: 78,
    nonBrandedCoverage: 71,
  },
  'brand-003': {
    id: 'snapshot-003',
    brandId: 'brand-003',
    timestamp: '2024-01-15T09:15:00Z',
    modules: [],
    aiVisibilityScore: 68,
    eeatScore: 72,
    nonBrandedCoverage: 64,
  },
}

export const getSnapshot = (brandId: string): AuditSnapshot | null => {
  return MOCKED_SNAPSHOTS[brandId] || null
}
