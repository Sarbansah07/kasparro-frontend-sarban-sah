'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { Card, CardBody } from '@/components/ui/Card'
import Link from 'next/link'

export default function Home() {
  const modules = [
    { id: 1, name: 'Content Alignment', icon: '📝', desc: 'Brand message clarity for AI' },
    { id: 2, name: 'EEAT & Authority', icon: '🛡️', desc: 'Trust & expertise signals' },
    { id: 3, name: 'Keyword Coverage', icon: '🎯', desc: 'Non-branded visibility' },
    { id: 4, name: 'Semantic Relevance', icon: '🧠', desc: 'LLM understanding alignment' },
    { id: 5, name: 'Link Authority', icon: '🔗', desc: 'Backlink & domain power' },
    { id: 6, name: 'Freshness Signals', icon: '🔄', desc: 'Content recency & updates' },
    { id: 7, name: 'Technical SEO', icon: '⚡', desc: 'Crawlability & indexing' },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="container-app text-center">
            <h1 className="heading-lg mb-4">Your Brand for AI-First Search</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
              Traditional SEO doesn&apos;t work for ChatGPT, Gemini, and Perplexity. Kasparro reveals how AI sees your brand — and what to fix.
            </p>
            <Link href="/app/dashboard">
              <Button size="lg" variant="primary" className="bg-blue-600 hover:bg-blue-700">
                Run Free AI-SEO Audit →
              </Button>
            </Link>
          </div>
        </section>

        {/* Problem-Solution */}
        <section className="section-padding bg-slate-50">
          <div className="container-app">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="heading-md mb-6">The Problem</h2>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex gap-3">
                    <span>❌</span>
                    <span>Traditional SEO optimizes for Google algorithms, not LLMs</span>
                  </li>
                  <li className="flex gap-3">
                    <span>❌</span>
                    <span>Backlinks matter less; trust and clarity matter more</span>
                  </li>
                  <li className="flex gap-3">
                    <span>❌</span>
                    <span>Your competitors are already visible in ChatGPT results</span>
                  </li>
                  <li className="flex gap-3">
                    <span>❌</span>
                    <span>No tool audits your brand for AI-native search</span>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="heading-md mb-6">The Solution</h2>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex gap-3">
                    <span>✓</span>
                    <span>7-module audit specifically for AI-SIER evaluation</span>
                  </li>
                  <li className="flex gap-3">
                    <span>✓</span>
                    <span>Real data on how ChatGPT, Gemini, and Perplexity see you</span>
                  </li>
                  <li className="flex gap-3">
                    <span>✓</span>
                    <span>Prioritized, actionable recommendations</span>
                  </li>
                  <li className="flex gap-3">
                    <span>✓</span>
                    <span>Track visibility as you improve</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7 Modules */}
        <section className="section-padding">
          <div className="container-app">
            <h2 className="heading-md text-center mb-12">The 7 Audit Modules</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {modules.map((mod) => (
                <Card key={mod.id}>
                  <CardBody className="text-center">
                    <div className="text-4xl mb-3">{mod.icon}</div>
                    <h3 className="font-semibold mb-2">{mod.name}</h3>
                    <p className="text-sm text-slate-600">{mod.desc}</p>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pipeline */}
        <section className="section-padding bg-slate-50">
          <div className="container-app">
            <h2 className="heading-md text-center mb-12">How It Works</h2>
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                {['Brand Input', 'Context Pack', 'Audit', 'Recommendations'].map((step, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <p className="font-semibold text-center">{step}</p>
                    {idx < 3 && <div className="hidden md:block w-8 h-1 bg-slate-300" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-blue-600 text-white">
          <div className="container-app text-center">
            <h2 className="heading-md mb-4">See How You Rank for AI</h2>
            <p className="text-lg text-blue-100 mb-8">In 10 minutes. Free.</p>
            <Link href="/app/dashboard">
              <Button variant="primary" size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                Start Audit →
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
