'use client'

import React, { useEffect } from 'react'
import { useAuditStore } from '@/store/auditStore'
import { getAuditModules } from '@/data/auditModules'
import { ModuleSidebar } from '@/components/audit/ModuleSidebar'
import { ModuleDetail } from '@/components/audit/ModuleDetail'
import { Button } from '@/components/ui/Button'
import { BrandSelector } from '@/components/dashboard/BrandSelector'
import Link from 'next/link'

export default function AuditPage() {
  const { brands, selectedBrandId, selectedModuleId, setSelectedBrand, setSelectedModule } = useAuditStore()
  const modules = selectedBrandId ? getAuditModules(selectedBrandId) : []
  const selectedModule = modules.find((m) => m.id === selectedModuleId) || null

  useEffect(() => {
    if (brands.length > 0 && !selectedBrandId) {
      setSelectedBrand(brands[0].id)
    }
  }, [brands, selectedBrandId, setSelectedBrand])

  useEffect(() => {
    if (modules.length > 0 && !selectedModuleId) {
      setSelectedModule(modules[0].id)
    }
  }, [modules, selectedModuleId, setSelectedModule])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Audit Details</h1>
          <Link href="/app/dashboard">
            <Button variant="outline">← Back to Dashboard</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="heading-sm mb-4">Select Brand</h3>
              <BrandSelector brands={brands} selectedBrandId={selectedBrandId} />
            </div>
            <div>
              <h3 className="heading-sm mb-4">Audit Modules</h3>
              <ModuleSidebar modules={modules} selectedModuleId={selectedModuleId} />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <ModuleDetail module={selectedModule} />
          </div>
        </div>
      </main>
    </div>
  )
}
