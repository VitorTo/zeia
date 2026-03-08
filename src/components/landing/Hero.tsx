import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-slate-950 text-slate-50 min-h-screen flex items-center justify-center">
      {/* Elementos de fundo dinâmico (Gradients Modernos e Glassmorphism) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />

      <div className="container relative mx-auto px-4 md:px-6 text-center flex flex-col items-center z-10">

        {/* Badge superior sutil */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="w-4 h-4" />
          <span>Curadoria Inteligente de IAs</span>
        </div>

        {/* Headline de impacto */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight mb-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150 fill-mode-both">
          Descubra o Status da Arte em <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            Inteligência Artificial
          </span> para Você
        </h1>

        {/* Sub-headline clara e direta */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-normal animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
          Chega de perder tempo testando centenas de ferramentas.
          Responda a perguntas rápidas sobre seu perfil e receba um
          <strong className="text-slate-200 font-semibold"> stack personalizado </strong>
          das melhores IAs para acelerar seu fluxo de trabalho.
        </p>

        {/* CTAs (Call to Actions) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500 fill-mode-both">
          <Link
            href="/onboarding"
            className="group relative inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-sm font-bold text-white bg-blue-600 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-950 transition-all hover:bg-blue-500 hover:scale-105 shadow-lg shadow-blue-600/25"
          >
            <span>Iniciar Diagnóstico de Perfil</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/sobre"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-sm font-medium text-slate-300 bg-transparent border border-slate-700 rounded-full hover:bg-slate-800 hover:text-white transition-colors"
          >
            Entender como funciona
          </Link>
        </div>

      </div>
    </section>
  );
}
