'use client'

import React, { useEffect } from 'react'
import { useAuditStore } from '@/store/auditStore'
import { MOCKED_BRANDS } from '@/data/brands'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const setBrands = useAuditStore((state) => state.setBrands)

  useEffect(() => {
    setBrands(MOCKED_BRANDS)
  }, [setBrands])

  return <>{children}</>
}
