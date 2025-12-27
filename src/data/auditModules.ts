import { AuditModule } from '@/types/audit'

export const MOCKED_AUDIT_MODULES: Record<string, AuditModule[]> = {
  'brand-001': [
    {
      id: 'module-01-content-alignment',
      name: 'Content Alignment',
      description: 'Measures how well brand content aligns with AI-SIER query intent',
      icon: '📝',
      score: 78,
      maxScore: 100,
      status: 'warning',
      insights: [
        'Core brand messaging maps to 62% of target AI-SIER queries',
        'Content depth below benchmark in 4 key topic areas',
        'Missing structured data for 3 critical concept clusters',
      ],
      issues: [
        {
          id: 'issue-1',
          severity: 'warning',
          title: 'Shallow Coverage on Competitive Differentiators',
          description: 'Brand differentiators mentioned but not expanded with evidence or case studies.',
          affectedItems: ['AI-Native Architecture', 'Real-time Processing'],
        },
        {
          id: 'issue-2',
          severity: 'info',
          title: 'Missing EEAT Signals in Technical Content',
          description: 'Technical blog posts lack author credentials and publication metadata.',
          affectedItems: ['8 blog posts'],
        },
      ],
      recommendations: [
        {
          id: 'rec-1',
          title: 'Expand Competitive Positioning Content',
          description: 'Create 3-4 deep-dive case study pages highlighting how TechFlow differs from competitors. Include quantified outcomes.',
          priority: 'high',
          estimatedImpact: '+12-15% AI visibility improvement',
        },
        {
          id: 'rec-2',
          title: 'Add Author & Publication Metadata',
          description: 'Implement schema markup for author credentials, publication dates, and update frequency on all blog content.',
          priority: 'medium',
          estimatedImpact: '+5-7% EEAT score',
        },
      ],
      lastUpdated: '2024-01-20T10:00:00Z',
    },
    {
      id: 'module-02-eeat-authority',
      name: 'EEAT & Authority',
      description: 'Evaluates Experience, Expertise, Authoritativeness, and Trustworthiness signals',
      icon: '🛡️',
      score: 65,
      maxScore: 100,
      status: 'critical',
      insights: [
        'Author credentials visible on 35% of content (target: 80%)',
        'Zero third-party endorsements or case studies',
        'Domain authority signals weak for AI-first search',
      ],
      issues: [
        {
          id: 'issue-3',
          severity: 'critical',
          title: 'Missing Author Credentials Across Blog',
          description: 'Blog posts lack author bio, credentials, or social proof.',
          affectedItems: ['25 blog posts'],
        },
        {
          id: 'issue-4',
          severity: 'critical',
          title: 'No Third-Party Validation',
          description: 'Zero customer testimonials, case studies, or press mentions visible.',
          affectedItems: ['Brand trust signals'],
        },
      ],
      recommendations: [
        {
          id: 'rec-3',
          title: 'Build Author Credibility Program',
          description: 'Document and prominently display author expertise: bio, LinkedIn, past speaking/publications.',
          priority: 'high',
          estimatedImpact: '+20-25% EEAT improvement',
        },
        {
          id: 'rec-4',
          title: 'Publish 5-8 Customer Case Studies',
          description: 'Create detailed case studies with quantified results, customer names, and outcomes.',
          priority: 'high',
          estimatedImpact: '+15-20% authority signals',
        },
      ],
      lastUpdated: '2024-01-20T10:00:00Z',
    },
    {
      id: 'module-03-keyword-coverage',
      name: 'Keyword Coverage',
      description: 'Maps brand content to target keyword clusters and intent',
      icon: '🎯',
      score: 72,
      maxScore: 100,
      status: 'warning',
      insights: [
        'Covers 68% of identified high-intent keywords',
        '12 mid-tier keyword clusters entirely unaddressed',
        'Non-branded coverage weaker than competitors',
      ],
      issues: [
        {
          id: 'issue-5',
          severity: 'warning',
          title: 'Gaps in Mid-Tier Keyword Clusters',
          description: 'Missing content for 12 important but less obvious keyword clusters.',
          affectedItems: ['Data visualization', 'Real-time dashboards', 'Cloud infrastructure'],
        },
      ],
      recommendations: [
        {
          id: 'rec-5',
          title: 'Create Content for Top 12 Keyword Gaps',
          description: 'Prioritize content creation for identified keyword clusters with medium search intent.',
          priority: 'medium',
          estimatedImpact: '+10-15% keyword visibility',
        },
      ],
      lastUpdated: '2024-01-20T10:00:00Z',
    },
    {
      id: 'module-04-semantic-relevance',
      name: 'Semantic Relevance',
      description: 'Assesses semantic alignment with AI language model understanding',
      icon: '🧠',
      score: 81,
      maxScore: 100,
      status: 'healthy',
      insights: [
        'High semantic alignment across core brand topics',
        'Consistent terminology and concept clustering',
        'Good use of related-concept expansion',
      ],
      issues: [],
      recommendations: [
        {
          id: 'rec-6',
          title: 'Expand Concept Definitions',
          description: 'Add glossary or definitions for 5-7 technical terms used throughout site.',
          priority: 'low',
          estimatedImpact: '+3-5% clarity for LLM parsing',
        },
      ],
      lastUpdated: '2024-01-20T10:00:00Z',
    },
    {
      id: 'module-05-link-authority',
      name: 'Link & Authority',
      description: 'Analyzes backlink profile and domain authority signals',
      icon: '🔗',
      score: 58,
      maxScore: 100,
      status: 'critical',
      insights: [
        'Backlink profile weak: 120 total referring domains (competitors: 500+)',
        'Zero links from tier-1 tech publications',
        'No authority hubs linking to brand',
      ],
      issues: [
        {
          id: 'issue-6',
          severity: 'critical',
          title: 'Insufficient Backlink Coverage',
          description: 'Backlink count significantly below competitive benchmark.',
          affectedItems: ['Overall domain authority'],
        },
      ],
      recommendations: [
        {
          id: 'rec-7',
          title: 'Outreach to Tech Tier-1 Publications',
          description: 'Target 20+ tech publications (Hacker News, TechCrunch, dev.to, etc.) with press or guest post outreach.',
          priority: 'high',
          estimatedImpact: '+30-40 high-quality backlinks',
        },
      ],
      lastUpdated: '2024-01-20T10:00:00Z',
    },
    {
      id: 'module-06-freshness-signals',
      name: 'Freshness & Signals',
      description: 'Tracks content update frequency and recency signals',
      icon: '🔄',
      score: 74,
      maxScore: 100,
      status: 'warning',
      insights: [
        'Core pages updated every 30-60 days (good)',
        'Blog dormant for 45 days (outdated perception risk)',
        'Missing "last updated" metadata on 30% of pages',
      ],
      issues: [
        {
          id: 'issue-7',
          severity: 'warning',
          title: 'Blog Publishing Lag',
          description: 'No new blog posts in 45 days. AI-SIERs interpret as stale content.',
          affectedItems: ['Blog section'],
        },
      ],
      recommendations: [
        {
          id: 'rec-8',
          title: 'Establish Consistent Publishing Cadence',
          description: 'Commit to 1-2 blog posts per week minimum. Add metadata to track publishing recency.',
          priority: 'medium',
          estimatedImpact: '+10-12% freshness signal',
        },
      ],
      lastUpdated: '2024-01-20T10:00:00Z',
    },
    {
      id: 'module-07-technical-seo',
      name: 'Technical SEO',
      description: 'Audits crawlability, indexability, and technical standards',
      icon: '⚡',
      score: 88,
      maxScore: 100,
      status: 'healthy',
      insights: [
        'Core Web Vitals: All green',
        'Structured data coverage: 95% of pages',
        'Crawlability: No blockers detected',
      ],
      issues: [],
      recommendations: [
        {
          id: 'rec-9',
          title: 'Add JSON-LD for FAQ Schema',
          description: 'Implement FAQ schema on product pages to improve LLM context extraction.',
          priority: 'low',
          estimatedImpact: '+2-3% AI parsing clarity',
        },
      ],
      lastUpdated: '2024-01-20T10:00:00Z',
    },
  ],
  'brand-002': [],
  'brand-003': [],
}

export const getAuditModules = (brandId: string): AuditModule[] => {
  return MOCKED_AUDIT_MODULES[brandId] || []
}
