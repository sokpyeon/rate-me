'use client'

import { useState } from 'react'

// Aurora Protocol - Predictive Sentiment Component
export function AuroraProtocol() {
  return (
    <div className="md:col-span-2 bg-surface-container-low rounded-xl p-8 relative overflow-hidden group">
      {/* Ambient glow effect */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all duration-700"></div>
      
      <div className="relative z-10">
        {/* Header indicator */}
        <div className="flex items-center gap-2 mb-6">
          <div className="h-2 w-2 rounded-full bg-primary"></div>
          <span className="section-title text-primary">AURORA PROTOCOL</span>
        </div>
        
        <h3 className="text-2xl font-manrope font-bold mb-4 text-on-surface">
          Predictive Sentiment Shift
        </h3>
        
        <p className="text-on-surface-variant leading-relaxed mb-6 max-w-lg">
          AI synthesis detects a 12% increase in high-affinity keywords across EMEA regions. 
          Projected conversion momentum suggests an aggressive expansion window over the next 14 days.
        </p>
        
        {/* Nebula Confidence Badge */}
        <div className="glass-badge">
          <span className="material-symbols-outlined text-xs text-on-tertiary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_awesome
          </span>
          <span className="text-[10px] font-bold text-on-tertiary-fixed">NEBULA CONFIDENCE: 98.4%</span>
        </div>
      </div>
    </div>
  )
}

// Pulsar Anomalies - Alert System Component
export function PulsarAnomalies() {
  const [alerts, setAlerts] = useState([
    { id: 1, title: 'Suspicious Review Spike', location: 'North American West Node', status: 'active' },
    { id: 2, title: 'Integrity Check Complete', location: 'LatAm Distribution', status: 'resolved' },
  ])
  
  return (
    <div className="bg-surface-container-high rounded-xl p-8 border border-error/5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-8">
        <span className="section-title text-error">PULSAR ANOMALIES</span>
        <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>
          crisis_alert
        </span>
      </div>
      
      <div className="space-y-6">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex gap-4">
            <div className={`h-1 w-8 rounded-full mt-3 ${alert.status === 'active' ? 'bg-error' : 'bg-surface-variant'}`}></div>
            <div>
              <p className={`text-sm font-bold ${alert.status === 'active' ? 'text-on-surface' : 'text-on-surface opacity-60'}`}>
                {alert.title}
              </p>
              <p className="text-xs text-on-surface-variant">{alert.location}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 pt-6 border-t border-white/5">
        <button className="w-full py-3 bg-surface-container-highest hover:bg-surface-bright text-on-surface text-xs font-bold rounded-lg transition-colors border border-outline-variant/10">
          VIEW FULL LOGS
        </button>
      </div>
    </div>
  )
}

// Intelligence Layers Container
export default function IntelligenceLayers() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <AuroraProtocol />
      <PulsarAnomalies />
    </div>
  )
}