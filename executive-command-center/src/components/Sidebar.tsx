'use client'

import { useState } from 'react'

// Sidebar Navigation Component
export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('intelligence')
  
  const navItems = [
    { id: 'intelligence', icon: 'insights', label: 'Intelligence' },
    { id: 'operations', icon: 'hub', label: 'Operations' },
    { id: 'identity', icon: 'person_search', label: 'Identity' },
    { id: 'analytics', icon: 'monitoring', label: 'Analytics' },
    { id: 'settings', icon: 'settings_suggest', label: 'Settings' },
  ]
  
  const bottomItems = [
    { icon: 'help', label: 'Help' },
    { icon: 'logout', label: 'Logout' },
  ]
  
  return (
    <aside className="hidden md:flex flex-col h-screen w-64 bg-surface-container-lowest border-r border-surface-container/15 sticky top-0">
      {/* Logo Section */}
      <div className="p-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary text-xl">hub</span>
          </div>
          <h1 className="text-on-surface font-black font-manrope text-xl tracking-tight">BBB Command</h1>
        </div>
        <p className="text-on-surface-variant opacity-70 text-xs font-manrope ml-11">Executive Intelligence</p>
      </div>
      
      {/* Main Nav */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveItem(item.id)}
            className={activeItem === item.id 
              ? 'nav-item-active w-full text-left' 
              : 'nav-item w-full text-left'
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-manrope text-sm">{item.label}</span>
          </button>
        ))}
      </nav>
      
      {/* Bottom Section */}
      <div className="px-4 py-8 border-t border-surface-container/30 space-y-2">
        {bottomItems.map((item, idx) => (
          <button key={idx} className="nav-item w-full text-left">
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-manrope text-sm">{item.label}</span>
          </button>
        ))}
      </div>
    </aside>
  )
}