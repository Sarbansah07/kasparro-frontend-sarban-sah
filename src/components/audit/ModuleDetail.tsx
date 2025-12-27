import React from 'react'
import { AuditModule } from '@/types/audit'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Score } from '@/components/ui/Score'

interface ModuleDetailProps {
  module: AuditModule | null
}

export const ModuleDetail: React.FC<ModuleDetailProps> = ({ module }) => {
  if (!module) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Select a module to view details</p>
      </div>
    )
  }

  const statusColors: Record<string, string> = {
    healthy: 'success',
    warning: 'warning',
    critical: 'critical',
  }

  const severityColors: Record<string, string> = {
    critical: 'critical',
    warning: 'warning',
    info: 'info',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardBody className="flex items-start justify-between gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <h2 className="heading-md">{module.name}</h2>
              <Badge variant={statusColors[module.status]}>{module.status}</Badge>
            </div>
            <p className="text-slate-600">{module.description}</p>
          </div>
          <div className="flex-shrink-0">
            <Score value={module.score} maxValue={module.maxScore} size="lg" showLabel={true} />
          </div>
        </CardBody>
      </Card>

      {/* Insights */}
      {module.insights.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="heading-sm">Key Insights</h3>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3">
              {module.insights.map((insight, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700">
                  <span className="flex-shrink-0 text-blue-600">•</span>
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      )}

      {/* Issues */}
      {module.issues.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="heading-sm">Issues & Flags</h3>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {module.issues.map((issue) => (
                <div key={issue.id} className="border-l-4 border-red-400 pl-4 py-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-slate-900">{issue.title}</h4>
                        <Badge variant={severityColors[issue.severity]}>{issue.severity}</Badge>
                      </div>
                      <p className="text-slate-600 text-sm mb-2">{issue.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {issue.affectedItems.map((item) => (
                          <span key={item} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}

      {/* Recommendations */}
      {module.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="heading-sm">Recommendations</h3>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {module.recommendations.map((rec) => (
                <div key={rec.id} className="border-l-4 border-green-400 pl-4 py-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 mb-2">{rec.title}</h4>
                      <p className="text-slate-600 text-sm mb-3">{rec.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="info">Priority: {rec.priority}</Badge>
                        <span className="text-sm font-medium text-green-700">Impact: {rec.estimatedImpact}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  )
}
