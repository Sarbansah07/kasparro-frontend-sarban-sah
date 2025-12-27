import React from 'react'
import { AuditSnapshot } from '@/types/audit'
import { Card, CardBody } from '@/components/ui/Card'
import { Score } from '@/components/ui/Score'

interface SnapshotCardsProps {
  snapshot: AuditSnapshot | null
}

export const SnapshotCards: React.FC<SnapshotCardsProps> = ({ snapshot }) => {
  if (!snapshot) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Select a brand to view snapshot</p>
      </div>
    )
  }

  const lastAudit = new Date(snapshot.timestamp)
  const daysAgo = Math.floor((Date.now() - lastAudit.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div>
      <p className="text-sm text-slate-500 mb-6">Last audit: {daysAgo} days ago</p>
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardBody className="text-center py-8">
            <p className="text-sm text-slate-600 mb-4">AI Visibility Score</p>
            <Score value={snapshot.aiVisibilityScore} size="md" showLabel={true} />
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-8">
            <p className="text-sm text-slate-600 mb-4">EEAT / Trust Score</p>
            <Score value={snapshot.eeatScore} size="md" showLabel={true} />
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-8">
            <p className="text-sm text-slate-600 mb-4">Non-Branded Coverage</p>
            <Score value={snapshot.nonBrandedCoverage} size="md" showLabel={true} />
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
