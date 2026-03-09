'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code, Lightbulb, GraduationCap, Dumbbell, User } from 'lucide-react'
import { createUserAction } from '@/app/actions/user'

type ProfileType = 'DEVELOPER' | 'ENTREPRENEUR' | 'STUDENT' | 'FITNESS' | 'OTHER'
type TechLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

interface OnboardingData {
  profileType: ProfileType | ''
  techLevel: TechLevel | ''
  focus: string
  email: string
}

const profiles = [
  { id: 'DEVELOPER', label: 'Desenvolvedor', icon: Code },
  { id: 'ENTREPRENEUR', label: 'Empreendedor', icon: Lightbulb },
  { id: 'STUDENT', label: 'Estudante', icon: GraduationCap },
  { id: 'FITNESS', label: 'Fitness/Saúde', icon: Dumbbell },
  { id: 'OTHER', label: 'Outro', icon: User },
]

const techLevels = [
  { id: 'BEGINNER', label: 'Iniciante', description: 'Tenho pouca ou nenhuma experiência com ferramentas complexas.' },
  { id: 'INTERMEDIATE', label: 'Intermediário', description: 'Uso ferramentas no dia a dia e conheço o básico de programação ou automação.' },
  { id: 'ADVANCED', label: 'Avançado', description: 'Tenho conhecimento técnico profundo e crio minhas próprias soluções.' },
]

export default function MultiStepOnboarding() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<OnboardingData>({
    profileType: '',
    techLevel: '',
    focus: '',
    email: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleNext = () => setStep((s) => Math.min(s + 1, 3))
  const handleBack = () => setStep((s) => Math.max(s - 1, 1))

  const handleProfileSelect = (id: ProfileType) => {
    setData((prev) => ({ ...prev, profileType: id }))
  }

  const handleTechLevelSelect = (id: TechLevel) => {
    setData((prev) => ({ ...prev, techLevel: id }))
  }

  const handleFocusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData((prev) => ({ ...prev, focus: e.target.value }))
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData((prev) => ({ ...prev, email: e.target.value }))
  }

  const canProceedStep1 = data.profileType !== ''
  const canProceedStep2 = data.techLevel !== ''
  const canSubmit = data.focus.trim() !== '' && data.email.includes('@')

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-2xl mx-auto p-4 flex-1">
      {/* ProgressBar */}
      <div className="w-full mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-slate-500">Passo {step} de 3</span>
          <span className="text-sm font-medium text-slate-500">
            {step === 1 && 'Perfil'}
            {step === 2 && 'Nível Técnico'}
            {step === 3 && 'Objetivo'}
          </span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-blue-600 rounded-full"
            initial={{ width: '33%' }}
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Form Container */}
      <div className="w-full bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-10 relative overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait">
          {/* STEP 1: Quem é você? */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Quem é você?</h2>
              <p className="text-slate-500 mb-8">Isso nos ajudará a personalizar as suas recomendações.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {profiles.map((profile) => {
                  const Icon = profile.icon
                  const isSelected = data.profileType === profile.id
                  
                  return (
                    <button
                      key={profile.id}
                      onClick={() => handleProfileSelect(profile.id as ProfileType)}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
                        isSelected 
                          ? 'border-blue-600 bg-blue-50 text-blue-700' 
                          : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-blue-600' : 'text-slate-500'}`} />
                      <span className="font-medium">{profile.label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-auto flex justify-end">
                <button
                  onClick={handleNext}
                  disabled={!canProceedStep1}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium shadow-md shadow-blue-500/20 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Continuar
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Nível Técnico */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Qual seu nível técnico?</h2>
              <p className="text-slate-500 mb-8">Sinceridade ajuda a filtrar ferramentas confusas.</p>
              
              <div className="flex flex-col gap-4 mb-8">
                {techLevels.map((level) => {
                  const isSelected = data.techLevel === level.id
                  
                  return (
                    <button
                      key={level.id}
                      onClick={() => handleTechLevelSelect(level.id as TechLevel)}
                      className={`flex flex-col text-left p-5 rounded-xl border-2 transition-all duration-200 ${
                        isSelected 
                          ? 'border-blue-600 bg-blue-50' 
                          : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`font-semibold text-lg mb-1 ${isSelected ? 'text-blue-700' : 'text-slate-900'}`}>
                        {level.label}
                      </span>
                      <span className={`text-sm ${isSelected ? 'text-blue-600/80' : 'text-slate-500'}`}>
                        {level.description}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-auto flex justify-between">
                <button
                  onClick={handleBack}
                  className="px-6 py-3 text-slate-600 font-medium hover:text-slate-900 transition-colors"
                >
                  Voltar
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canProceedStep2}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium shadow-md shadow-blue-500/20 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Continuar
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Foco Inicial e Email */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Última etapa!</h2>
              <p className="text-slate-500 mb-8">O que você mais quer resolver hoje e como entramos em contato?</p>
              
              <form action={createUserAction} onSubmit={() => setIsSubmitting(true)} className="flex flex-col gap-6 flex-1">
                {/* Hidden fields to pass previous steps data to the Server Action */}
                <input type="hidden" name="profileType" value={data.profileType} />
                <input type="hidden" name="techLevel" value={data.techLevel} />

                <div className="flex flex-col gap-2">
                  <label htmlFor="focus" className="font-medium text-slate-700">Qual seu foco principal hoje?</label>
                  <input
                    type="text"
                    id="focus"
                    name="focus"
                    value={data.focus}
                    onChange={handleFocusChange}
                    placeholder="Ex: Organizar finanças, Produtividade, Treino..."
                    className="w-full p-4 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-400"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-medium text-slate-700">Seu melhor E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={data.email}
                    onChange={handleEmailChange}
                    placeholder="voce@exemplo.com"
                    className="w-full p-4 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-400"
                    required
                  />
                </div>

                <div className="mt-auto pt-6 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-3 text-slate-600 font-medium hover:text-slate-900 transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    disabled={!canSubmit || isSubmitting}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Salvando...
                      </>
                    ) : (
                      'Concluir'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
