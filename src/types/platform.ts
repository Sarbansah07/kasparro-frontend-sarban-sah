export interface PipelineStage {
  id: string
  name: string
  description: string
  inputs: string[]
  outputs: string[]
}

export interface ContextPack {
  brandContent: string[]
  webContext: string[]
  aiSearchContext: string[]
  competitorInsights: string[]
}

export interface AuditInput {
  brandWebsite: string
  brandContent: string[]
  targetAISEs: string[]
  competitorDomains: string[]
}
