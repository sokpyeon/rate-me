'use client'

import { useState } from 'react'

export default function TopNavbar() {
  const [searchQuery, setSearchQuery] = useState('')
  
  return (
    <header className="bg-background flex justify-between items-center w-full px-8 h-16 sticky top-0 z-40">
      {/* Search Bar */}
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">search</span>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-lowest border-none text-on-surface rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-on-surface-variant"
            placeholder="Search executive signals..."
          />
        </div>
      </div>
      
      {/* Actions & Profile */}
      <div className="flex items-center gap-6 ml-8">
        <div className="flex items-center gap-4">
          <button className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-lg transition-colors scale-95 duration-150">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-lg transition-colors scale-95 duration-150">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <button className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-lg transition-colors scale-95 duration-150">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
        
        {/* Avatar */}
        <div className="h-8 w-8 rounded-full bg-surface-container overflow-hidden">
          <img 
            alt="Executive User Profile" 
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvxq3vkS1CfAY0iA8oIEEF5kasdgel4gsD7QHTUrRsEfSQhE2YGFRE8_FU8AhZ9Gf59L9sP125VVfpbIteMgVT63AgmgVsahQIZmiJfR7HZgxAuh5qD3tiz3SyiHZd3og2DuDC-1FZgYEWmC8m4EfhWNg9vasvk_omloZJlYdBpAzXjgeAp8UIGEimlpWAN05nxvWvJfCGD0JySG2lYsrzvTtJd5MnAtJ9McCYGCvnSNfcp6lp7391VCIJoDjBc4YREYkwmXjcIW0"
          />
        </div>
      </div>
    </header>
  )
}