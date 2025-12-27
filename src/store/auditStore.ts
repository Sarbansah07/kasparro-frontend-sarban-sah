import { create } from 'zustand'
import { Brand } from '@/types/audit'

interface AuditState {
  selectedBrandId: string | null
  selectedModuleId: string | null
  brands: Brand[]

  setSelectedBrand: (brandId: string) => void
  setSelectedModule: (moduleId: string) => void
  setBrands: (brands: Brand[]) => void
}

export const useAuditStore = create<AuditState>((set) => ({
  selectedBrandId: null,
  selectedModuleId: null,
  brands: [],

  setSelectedBrand: (brandId: string) =>
    set({ selectedBrandId: brandId, selectedModuleId: null }),

  setSelectedModule: (moduleId: string) =>
    set({ selectedModuleId: moduleId }),

  setBrands: (brands: Brand[]) => set({ brands }),
}))
