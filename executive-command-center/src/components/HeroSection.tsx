'use client'

import { useState } from 'react'

interface QuasarCoreProps {
  score?: number
}

export default function HeroSection({ score = 94.2 }: QuasarCoreProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
      {/* Hero Text */}
      <div className="lg:col-span-8">
        <h2 className="font-manrope font-extrabold text-4xl text-on-surface tracking-tight mb-2">
          Executive Intelligence Center
        </h2>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Sovereign insights powered by QUASAR engine. Analyzing real-time performance clusters 
          across the global organization.
        </p>
      </div>
      
      {/* QUASAR Core Score */}
      <div className="lg:col-span-4 flex justify-end">
        <div className="bg-surface-container-low p-6 rounded-xl w-full border border-primary/5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-on-surface-variant text-xs font-bold tracking-widest uppercase">
              QUASAR CORE
            </span>
            <span className="bg-green-500/10 text-green-400 text-[10px] px-2 py-0.5 rounded-full border border-green-500/20">
              OPERATIONAL
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-manrope font-black text-on-surface">{score}</span>
            <span className="text-primary font-bold text-xl">/100</span>
          </div>
          <p className="text-xs text-on-surface-variant mt-2">Global Org Health Score</p>
        </div>
      </div>
    </section>
  )
}