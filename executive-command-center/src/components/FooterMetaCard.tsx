'use client'

import { useState } from 'react'

export default function FooterMetaCard() {
  // Mock analyst avatars (using placeholder images)
  const analysts = [
    { id: 1, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsMMUUi3i6E00km0drfiaqyZXX7fvS8ei8RGLxYy7L8kZ7zZMtvWTeZCn0lLr3gRcTMgFvySscmPhA20yUxpE9BpNxCMFpffy5Th_bcTF2arLVLzuOb3HQI3_wqfJ_2SMYVetCtFXjKASyAOE_FXsCynkKFVpNUsrDjN8-vxWZp9Lg8XXsFYn4lNY4jXA9g3Qh6Lq2-djd1sMpdYw9jgKyDgmIOl4d43klGn9STxw9o8YiwAKVerwq-BbE7zVkJ8I-2_3jC0mGZ1U' },
    { id: 2, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiyW5h-SZtDiQwVJHWP4n7o-Edm2yPSQxf72R5gDnXNrhv6D1hWPl8GfZyuXjGdMpaI-lOkvPTm6qH7ci49edA776gA8qNiJPHdydCFolHCbRPcMwarNoEsOZX7UYzVWr8v3bZj-9ytFhdymyzNsxGWKqPb-Z5BV5Lkd5WlgrOm240hCxkNhkRfmiezZuPBbgJanzyUEit53u18cCI-gzFf1kok4WAOzzTYvpQCNHbkvuaM1cdTSsRJ2S77AtMqZfryavHS1_9H2Q' },
    { id: 3, src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqdafreTDnfbf2wYSXuaNcdXwJTZVTRt1KqOsyhq4IYm-uYHD3YODwGJ0QeslZgTT_bhNIynl4GYnCv1hX4VwN0NfNJwBObM8n9hE4SMpRhLU40RSLXrMsSMLXaqlq8xdu-T9xSa1EoAT33HuYKw0jzqRIfUZTjj2tWc1TwesJ3Fzsk_1K2TxtJNJZUa04iIlUHWeOA76BZH-Vnd074sY9E61rRRiKDm1aWCXhfk63_yNyTerNWtbCaBXAONRIJbPJ4cBzwPfVhCg' },
  ]
  
  return (
    <footer className="glass-panel rounded-xl p-6 border border-white/5 flex items-center justify-between">
      <div className="flex items-center gap-6">
        {/* Analyst Avatars */}
        <div className="flex -space-x-3">
          {analysts.map((analyst) => (
            <img 
              key={analyst.id}
              alt={`Analyst ${analyst.id}`}
              className="h-8 w-8 rounded-full border-2 border-surface"
              src={analyst.src}
            />
          ))}
          <div className="h-8 w-8 rounded-full border-2 border-surface bg-surface-container-highest flex items-center justify-center text-[10px] font-bold">
            +12
          </div>
        </div>
        <p className="text-xs text-on-surface-variant">Human oversight active. Intelligence verified by Sovereign Integrity team.</p>
      </div>
      
      {/* Secure Badge */}
      <div className="flex items-center gap-4">
        <span className="text-[10px] font-bold text-primary tracking-widest">SECURE END-TO-END</span>
        <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
          verified_user
        </span>
      </div>
    </footer>
  )
}