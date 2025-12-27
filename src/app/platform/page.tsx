'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { PIPELINE_STAGES, CONTEXT_PACK_DESCRIPTION, SAMPLE_AUDIT_INPUT } from '@/data/platform'

export default function PlatformPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="section-padding bg-slate-50">
          <div className="container-app">
            <h1 className="heading-lg mb-6">The Kasparro Platform</h1>
            <p className="text-xl text-slate-600 max-w-3xl">
              A complete system for understanding how AI-first search engines evaluate your brand, and a roadmap to improve visibility.
            </p>
          </div>
        </section>

        {/* Pipeline Overview */}
        <section className="section-padding">
          <div className="container-app">
            <h2 className="heading-md mb-12">Audit Pipeline</h2>
            <div className="space-y-6">
              {PIPELINE_STAGES.map((stage, idx) => (
                <Card key={stage.id}>
                  <CardBody>
                    <div className="grid md:grid-cols-4 gap-6">
                      <div>
                        <p className="text-sm text-slate-500 mb-2">Step {idx + 1}</p>
                        <h3 className="heading-sm">{stage.name}</h3>
                        <p className="text-slate-600 mt-2">{stage.description}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 mb-2">Inputs:</p>
                        <ul className="text-sm text-slate-600 space-y-1">
                          {stage.inputs.map((input) => (
                            <li key={input}>• {input}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 mb-2">Outputs:</p>
                        <ul className="text-sm text-slate-600 space-y-1">
                          {stage.outputs.map((output) => (
                            <li key={output}>• {output}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex items-center justify-center">
                        <div className="text-4xl">{idx === 0 ? '📥' : idx === 1 ? '🧠' : idx === 2 ? '🔍' : '📊'}</div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Context Pack */}
        <section className="section-padding bg-slate-50">
          <div className="container-app">
            <h2 className="heading-md mb-12">The Context Pack</h2>
            <p className="text-lg text-slate-600 mb-8">
              Before auditing, Kasparro synthesizes four layers of context:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <h3 className="heading-sm">Brand Content</h3>
                </CardHeader>
                <CardBody>
                  <ul className="space-y-2 text-slate-600">
                    {CONTEXT_PACK_DESCRIPTION.brandContent.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span> {item}
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
              <Card>
                <CardHeader>
                  <h3 className="heading-sm">Web Context</h3>
                </CardHeader>
                <CardBody>
                  <ul className="space-y-2 text-slate-600">
                    {CONTEXT_PACK_DESCRIPTION.webContext.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span> {item}
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
              <Card>
                <CardHeader>
                  <h3 className="heading-sm">AI-SIER Context</h3>
                </CardHeader>
                <CardBody>
                  <ul className="space-y-2 text-slate-600">
                    {CONTEXT_PACK_DESCRIPTION.aiSearchContext.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span> {item}
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
              <Card>
                <CardHeader>
                  <h3 className="heading-sm">Competitive Insights</h3>
                </CardHeader>
                <CardBody>
                  <ul className="space-y-2 text-slate-600">
                    {CONTEXT_PACK_DESCRIPTION.competitorInsights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span>•</span> {item}
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            </div>
          </div>
        </section>

        {/* Example Input */}
        <section className="section-padding">
          <div className="container-app">
            <h2 className="heading-md mb-8">Example: TechFlow AI Audit Input</h2>
            <Card>
              <CardBody>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-4">Brand Website</h3>
                    <p className="text-slate-600 font-mono text-sm">{SAMPLE_AUDIT_INPUT.brandWebsite}</p>

                    <h3 className="font-semibold mt-8 mb-4">Brand Content Assets</h3>
                    <ul className="text-slate-600 space-y-1">
                      {SAMPLE_AUDIT_INPUT.brandContent.map((item) => (
                        <li key={item} className="text-sm">• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Target AI-SIERs</h3>
                    <ul className="text-slate-600 space-y-1">
                      {SAMPLE_AUDIT_INPUT.targetAISEs.map((sier) => (
                        <li key={sier} className="text-sm">• {sier}</li>
                      ))}
                    </ul>

                    <h3 className="font-semibold mt-8 mb-4">Competitors Analyzed</h3>
                    <ul className="text-slate-600 space-y-1">
                      {SAMPLE_AUDIT_INPUT.competitorDomains.map((domain) => (
                        <li key={domain} className="text-sm">• {domain}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </section>

        {/* Outputs */}
        <section className="section-padding bg-slate-50">
          <div className="container-app">
            <h2 className="heading-md mb-12">What You Get</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardBody>
                  <h3 className="heading-sm mb-4">📊 Dashboard</h3>
                  <p className="text-slate-600">Real-time audit results, module scores, and brand health at a glance.</p>
                </CardBody>
              </Card>
              <Card>
                <CardBody>
                  <h3 className="heading-sm mb-4">📋 Detailed Reports</h3>
                  <p className="text-slate-600">Deep-dive on each module: issues, insights, and evidence-based recommendations.</p>
                </CardBody>
              </Card>
              <Card>
                <CardBody>
                  <h3 className="heading-sm mb-4">🎯 Action Roadmap</h3>
                  <p className="text-slate-600">Prioritized, scoped recommendations with expected impact on visibility.</p>
                </CardBody>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
