import React from 'react'
import MultiStepOnboarding from '@/components/onboarding/MultiStepOnboarding'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Onboarding - Zeia',
  description: 'Bem-vindo(a)! Complete seu onboarding para receber ferramentas adequadas.',
}

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="p-6 border-b border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <span className="text-xl font-black tracking-tight text-blue-600">
            zeia<span className="text-slate-900">.ai</span>
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 py-12">
        <MultiStepOnboarding />
      </main>
      
      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Zeia. Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}
