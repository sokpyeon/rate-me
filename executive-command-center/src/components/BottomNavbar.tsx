'use client'

import { useState } from 'react'

export default function BottomNavbar() {
  const [activeItem, setActiveItem] = useState('dashboard')
  
  const navItems = [
    { id: 'capture', icon: 'camera', label: 'Capture' },
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'search', icon: 'search', label: 'Search' },
    { id: 'alerts', icon: 'notifications', label: 'Alerts' },
  ]
  
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-background/90 backdrop-blur-xl border-t border-primary/15 z-50 rounded-t-2xl shadow-[0_-8px_24px_rgba(0,0,0,0.4)]">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveItem(item.id)}
          className={`flex flex-col items-center justify-center transition-all duration-100 scale-90 ${
            activeItem === item.id 
              ? 'bg-primary-container text-on-surface' 
              : 'text-on-surface-variant active:bg-surface-container'
          }`}
        >
          <span className="material-symbols-outlined">{item.icon}</span>
          <span className="font-body text-[10px] font-medium mt-1">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}