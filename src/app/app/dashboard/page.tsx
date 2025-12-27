'use client'

import React, { useEffect } from 'react'
import { useAuditStore } from '@/store/auditStore'
import { getSnapshot } from '@/data/snapshots'
import { BrandSelector } from '@/components/dashboard/BrandSelector'
import { SnapshotCards } from '@/components/dashboard/SnapshotCards'
import { Card, CardBody } from '@/components/ui/Card'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function DashboardPage() {
  const { brands, selectedBrandId, setSelectedBrand } = useAuditStore()
  const snapshot = selectedBrandId ? getSnapshot(selectedBrandId) : null

  useEffect(() => {
    if (brands.length > 0 && !selectedBrandId) {
      setSelectedBrand(brands[0].id)
    }
  }, [brands, selectedBrandId, setSelectedBrand])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <Link href="/">
            <Button variant="outline">← Back to Home</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <BrandSelector brands={brands} selectedBrandId={selectedBrandId} />
            {selectedBrandId && (
              <Link href="/app/audit" className="block mt-6">
                <Button className="w-full" variant="primary">
                  View Audit →
                </Button>
              </Link>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <SnapshotCards snapshot={snapshot} />
          </div>
        </div>
      </main>
    </div>
  )
}
