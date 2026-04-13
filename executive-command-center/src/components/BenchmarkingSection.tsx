'use client'

import { useState } from 'react'

// Team Performance Distribution - Bar Chart
export function TeamDistribution() {
  const chartData = [
    { label: 'Q1-23', height: '40%', isHistorical: true },
    { label: 'Q2-23', height: '60%', isHistorical: true },
    { label: 'Q3-23', height: '85%', isHistorical: true },
    { label: 'CURRENT', height: '95%', isCurrent: true },
    { label: 'PROJ-Q1', height: '75%', isProjection: true },
    { label: 'PROJ-Q2', height: '50%', isProjection: true },
    { label: 'PROJ-Q3', height: '35%', isProjection: true },
  ]
  
  return (
    <div className="lg:col-span-7 bg-surface-container-low rounded-xl p-8">
      <div className="flex items-center justify-between mb-8">
        <h3 className="font-manrope font-bold text-xl">Team Distribution</h3>
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-surface-container rounded-md">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <span className="text-[10px] text-on-surface-variant">Performers</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-surface-container rounded-md">
            <div className="w-2 h-2 rounded-full bg-secondary"></div>
            <span className="text-[10px] text-on-surface-variant">Median</span>
          </div>
        </div>
      </div>
      
      {/* Chart */}
      <div className="h-64 flex items-end justify-between gap-2 px-2">
        {chartData.map((item, idx) => (
          <div 
            key={idx}
            className={`w-full relative group rounded-t-lg transition-all duration-300 ${
              item.isCurrent 
                ? 'bg-primary shadow-[0_-10px_20px_rgba(187,195,255,0.15)]' 
                : item.isProjection 
                  ? 'bg-surface-container-highest opacity-60' 
                  : 'bg-surface-container-highest'
            }`}
            style={{ height: item.height }}
          >
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
          </div>
        ))}
      </div>
      
      {/* Labels */}
      <div className="flex justify-between mt-4 text-[10px] text-on-surface-variant font-medium tracking-widest">
        <span>Q1-23</span>
        <span>Q2-23</span>
        <span>Q3-23</span>
        <span className="text-primary font-bold">CURRENT</span>
        <span>PROJ-Q1</span>
        <span>PROJ-Q2</span>
        <span>PROJ-Q3</span>
      </div>
    </div>
  )
}

// Benchmarking Progress Card
interface BenchmarkCardProps {
  title: string
  value: number
  median: number
  variant?: 'primary' | 'secondary'
}

export function BenchmarkCard({ title, value, median, variant = 'primary' }: BenchmarkCardProps) {
  const percentVsMedian = ((value - median) / median * 100).toFixed(1)
  const isPositive = value > median
  const colorClass = variant === 'primary' ? 'bg-primary' : 'bg-secondary'
  const textClass = variant === 'primary' ? 'text-primary' : 'text-secondary'
  const barWidth = Math.min((value / 100) * 100, 100)
  
  return (
    <div className="bg-surface-container-low rounded-xl p-8 flex-1">
      <h4 className={`section-title ${textClass} mb-6`}>{title}</h4>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-manrope font-bold">{value.toFixed(1)}%</span>
        <span className={`text-[10px] font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{percentVsMedian}% VS MEDIAN
        </span>
      </div>
      <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
        <div className={`h-full ${colorClass} rounded-full`} style={{ width: `${barWidth}%` }}></div>
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-[10px] text-on-surface-variant">Your Org</span>
        <span className="text-[10px] text-on-surface-variant">Industry Median ({median}%)</span>
      </div>
    </div>
  )
}

// Benchmarking Section Container
export default function BenchmarkingSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <TeamDistribution />
      <div className="lg:col-span-5 flex flex-col gap-6">
        <BenchmarkCard 
          title="Benchmarking: Objection Handling" 
          value={88.4} 
          median={76.0} 
          variant="primary"
        />
        <BenchmarkCard 
          title="Benchmarking: Close Rate" 
          value={34.1} 
          median={28.9} 
          variant="secondary"
        />
      </div>
    </div>
  )
}