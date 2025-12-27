'use client'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card, CardBody } from '@/components/ui/Card'

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-800 text-white">
          <div className="container-app">
            <h1 className="heading-lg mb-6">About Kasparro</h1>
            <p className="text-xl text-slate-300 max-w-3xl">
              We&apos;re building the operating system for brand visibility in AI-first search.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="section-padding">
          <div className="container-app">
            <div className="max-w-3xl">
              <h2 className="heading-md mb-6">Our Mission</h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                As AI-native search engines (ChatGPT, Gemini, Perplexity) reshape how people discover information, brands face a new visibility problem.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                Traditional SEO doesn&apos;t work. You can&apos;t buy visibility in ChatGPT. You can&apos;t game semantic search.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Kasparro helps brands understand how AI sees them, and provides a clear roadmap to increase visibility in the world&apos;s most powerful new search channels.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="section-padding bg-slate-50">
          <div className="container-app">
            <h2 className="heading-md mb-12">Product Philosophy</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardBody>
                  <h3 className="heading-sm mb-4">🎯 Clarity Over Buzz</h3>
                  <p className="text-slate-600">
                    We explain complex AI concepts in clear, actionable terms. No magic, no black boxes—just data-driven insights.
                  </p>
                </CardBody>
              </Card>
              <Card>
                <CardBody>
                  <h3 className="heading-sm mb-4">⚙️ Systems Thinking</h3>
                  <p className="text-slate-600">
                    Visibility isn&apos;t one thing. It&apos;s a system of interrelated factors: content, authority, trust, technical signals. We audit all of it.
                  </p>
                </CardBody>
              </Card>
              <Card>
                <CardBody>
                  <h3 className="heading-sm mb-4">📊 Data-Driven</h3>
                  <p className="text-slate-600">
                    Every recommendation is backed by real data on how AI-SIERs parse and rank content. No guesswork.
                  </p>
                </CardBody>
              </Card>
              <Card>
                <CardBody>
                  <h3 className="heading-sm mb-4">🚀 Actionable</h3>
                  <p className="text-slate-600">
                    We don&apos;t just identify problems. We give you a prioritized roadmap with expected impact for each recommendation.
                  </p>
                </CardBody>
              </Card>
            </div>
          </div>
        </section>

        {/* Vision */}
        <section className="section-padding">
          <div className="container-app">
            <div className="max-w-3xl">
              <h2 className="heading-md mb-6">Our Vision</h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                In 5 years, AI-native search will be as important as Google. Every brand will need to understand how AI sees them.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Kasparro is building the platform that makes that possible—one audit, one insight, one improvement at a time.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
