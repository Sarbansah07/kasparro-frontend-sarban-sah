'use client'

import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PIPELINE_STAGES } from '@/data/platform'
import Link from 'next/link'

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">System Architecture</h1>
          <Link href="/app/dashboard">
            <Button variant="outline">← Back to Dashboard</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="heading-md mb-6">Kasparro Audit Pipeline</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-3xl">
            Kasparro is built as a modular pipeline system. Each stage transforms data and passes insights forward, creating a complete audit of how AI-first search engines evaluate your brand.
          </p>
        </section>

        {/* Pipeline Visualization */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
            {PIPELINE_STAGES.map((stage, idx) => (
              <div key={stage.id} className="flex-1 flex flex-col items-center">
                <div className="w-32 h-32 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-lg text-center p-4 mb-4">
                  {stage.name}
                </div>
                {idx < PIPELINE_STAGES.length - 1 && (
                  <div className="hidden md:block absolute ml-32 mt-16 w-8 h-1 bg-slate-300" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Stages */}
        <section>
          <h2 className="heading-md mb-8">Pipeline Stages</h2>
          <div className="space-y-6">
            {PIPELINE_STAGES.map((stage) => (
              <Card key={stage.id}>
                <CardHeader>
                  <h3 className="heading-sm">{stage.name}</h3>
                  <p className="text-slate-600 mt-2">{stage.description}</p>
                </CardHeader>
                <CardBody>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-4">Inputs Received:</h4>
                      <ul className="space-y-2">
                        {stage.inputs.map((input) => (
                          <li key={input} className="flex gap-2 text-slate-700">
                            <span className="text-blue-600">→</span> {input}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-4">Outputs Produced:</h4>
                      <ul className="space-y-2">
                        {stage.outputs.map((output) => (
                          <li key={output} className="flex gap-2 text-slate-700">
                            <span className="text-green-600">✓</span> {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* Key Concepts */}
        <section className="mt-12">
          <h2 className="heading-md mb-8">Key Concepts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardBody>
                <h3 className="heading-sm mb-4">🧠 Input Assembler</h3>
                <p className="text-slate-600">
                  The entry point. Collects all brand assets (website, content, competitors) and normalizes them into a structured format ready for analysis.
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <h3 className="heading-sm mb-4">📦 Context Pack</h3>
                <p className="text-slate-600">
                  Synthesizes four layers: brand content, web context, AI search engine context, and competitive insights. This enriched context fuels the audit modules.
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <h3 className="heading-sm mb-4">🔍 7 Audit Modules</h3>
                <p className="text-slate-600">
                  Specialized evaluators: Content Alignment, EEAT & Authority, Keyword Coverage, Semantic Relevance, Link Authority, Freshness, and Technical SEO.
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <h3 className="heading-sm mb-4">📊 Output Surfaces</h3>
                <p className="text-slate-600">
                  Dashboard, detailed reports, and prioritized action roadmaps. Every output is data-driven and actionable.
                </p>
              </CardBody>
            </Card>
          </div>
        </section>

        {/* Design Principles */}
        <section className="mt-12">
          <h2 className="heading-md mb-8">Design Principles</h2>
          <div className="space-y-4">
            <Card>
              <CardBody className="flex gap-4">
                <span className="text-3xl">🎯</span>
                <div>
                  <h4 className="font-semibold mb-2">Modularity</h4>
                  <p className="text-slate-600">Each stage is independent. Outputs of one stage feed inputs of the next. Easy to extend or replace.</p>
                </div>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="flex gap-4">
                <span className="text-3xl">🔄</span>
                <div>
                  <h4 className="font-semibold mb-2">Data-Driven</h4>
                  <p className="text-slate-600">Every decision is backed by real data. No magic. Audits are reproducible and transparent.</p>
                </div>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="flex gap-4">
                <span className="text-3xl">⚡</span>
                <div>
                  <h4 className="font-semibold mb-2">Speed & Scalability</h4>
                  <p className="text-slate-600">Designed to audit brands at scale. Processing pipeline optimized for real-time insights.</p>
                </div>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="flex gap-4">
                <span className="text-3xl">📈</span>
                <div>
                  <h4 className="font-semibold mb-2">Actionability</h4>
                  <p className="text-slate-600">Not just problems—clear, prioritized recommendations with expected impact estimates.</p>
                </div>
              </CardBody>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
