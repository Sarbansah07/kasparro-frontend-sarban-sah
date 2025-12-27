import React from 'react'
import { useAuditStore } from '@/store/auditStore'
import { Brand } from '@/types/audit'

interface BrandSelectorProps {
  brands: Brand[]
  selectedBrandId: string | null
}

export const BrandSelector: React.FC<BrandSelectorProps> = ({ brands, selectedBrandId }) => {
  const setSelectedBrand = useAuditStore((state) => state.setSelectedBrand)

  return (
    <div>
      <h3 className="heading-sm mb-4">Select Brand</h3>
      <div className="space-y-2">
        {brands.map((brand) => (
          <button
            key={brand.id}
            onClick={() => setSelectedBrand(brand.id)}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
              selectedBrandId === brand.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <p className="font-semibold text-slate-900">{brand.name}</p>
            <p className="text-sm text-slate-600">{brand.domain}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
