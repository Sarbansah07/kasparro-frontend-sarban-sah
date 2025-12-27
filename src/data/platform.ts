import { PipelineStage, ContextPack, AuditInput } from '@/types/platform'

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'stage-input',
    name: 'Input Assembler',
    description: 'Collects brand website, content, and competitive landscape',
    inputs: ['Brand domain', 'Content library', 'Competitor domains', 'Target AI-SIERs'],
    outputs: ['Raw audit input', 'Metadata catalog'],
  },
  {
    id: 'stage-context',
    name: 'Context Pack',
    description: 'Synthesizes brand, web, AI search, and competitive context',
    inputs: ['Raw audit input', 'Metadata catalog'],
    outputs: ['Structured context', 'Query intent map'],
  },
  {
    id: 'stage-modules',
    name: '7 Audit Modules',
    description: 'Evaluates content alignment, authority, keywords, and technical signals',
    inputs: ['Structured context', 'Query intent map'],
    outputs: ['Module scores', 'Issues & insights', 'Recommendations'],
  },
  {
    id: 'stage-output',
    name: 'Output Surfaces',
    description: 'Generates dashboard, reports, and actionable roadmaps',
    inputs: ['Module scores', 'Issues & insights', 'Recommendations'],
    outputs: ['Dashboard', 'Detailed reports', 'Action prioritization'],
  },
]

export const CONTEXT_PACK_DESCRIPTION: ContextPack = {
  brandContent: [
    'Website pages and blog posts',
    'Product documentation',
    'Customer case studies',
    'Messaging frameworks',
  ],
  webContext: [
    'Competitor positioning',
    'Industry benchmarks',
    'Search volume data',
    'Market trends',
  ],
  aiSearchContext: [
    'ChatGPT retrieval patterns',
    'Gemini context preferences',
    'Perplexity source evaluation',
    'LLM interpretation models',
  ],
  competitorInsights: [
    'Competitor content strategies',
    'Authority signals used',
    'Keyword targeting approaches',
    'Technical implementation patterns',
  ],
}

export const SAMPLE_AUDIT_INPUT: AuditInput = {
  brandWebsite: 'techflow-ai.com',
  brandContent: [
    'Homepage + core product pages',
    '25+ blog posts',
    'Documentation site',
    'Customer case studies',
  ],
  targetAISEs: ['ChatGPT', 'Gemini', 'Perplexity', 'Claude'],
  competitorDomains: ['competitor-a.com', 'competitor-b.com', 'competitor-c.com'],
}
