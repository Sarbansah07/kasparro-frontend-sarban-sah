import React from 'react'
import { AuditModule } from '@/types/audit'
import { useAuditStore } from '@/store/auditStore'

interface ModuleSidebarProps {
  modules: AuditModule[]
  selectedModuleId: string | null
}

export const ModuleSidebar: React.FC<ModuleSidebarProps> = ({ modules, selectedModuleId }) => {
  const setSelectedModule = useAuditStore((state) => state.setSelectedModule)

  if (modules.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-500 text-sm">No modules available</p>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'border-l-4 border-green-500 bg-green-50'
      case 'warning':
        return 'border-l-4 border-amber-500 bg-amber-50'
      case 'critical':
        return 'border-l-4 border-red-500 bg-red-50'
      default:
        return 'border-l-4 border-slate-300'
    }
  }

  return (
    <div className="space-y-2">
      {modules.map((module) => (
        <button
          key={module.id}
          onClick={() => setSelectedModule(module.id)}
          className={`w-full text-left p-4 rounded-lg transition-all ${
            selectedModuleId === module.id
              ? `${getStatusColor(module.status)} border-2 border-blue-600`
              : `${getStatusColor(module.status)} border-2 border-transparent hover:border-slate-300`
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{module.icon}</span>
                <h4 className="font-semibold text-slate-900">{module.name}</h4>
              </div>
              <p className="text-xs text-slate-600">Score: {module.score}/{module.maxScore}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
