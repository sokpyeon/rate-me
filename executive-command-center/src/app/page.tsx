import Sidebar from '@/components/Sidebar'
import TopNavbar from '@/components/TopNavbar'
import HeroSection from '@/components/HeroSection'
import IntelligenceLayers from '@/components/IntelligenceLayers'
import BenchmarkingSection from '@/components/BenchmarkingSection'
import FooterMetaCard from '@/components/FooterMetaCard'
import BottomNavbar from '@/components/BottomNavbar'

export default function Home() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Desktop */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation */}
        <TopNavbar />
        
        {/* Main Content Canvas */}
        <main className="flex-1 p-8 overflow-y-auto space-y-8">
          {/* Hero Intelligence Section */}
          <HeroSection />
          
          {/* Intelligence Layers (Aurora/Nebula) */}
          <IntelligenceLayers />
          
          {/* Benchmarking & Data Visualization */}
          <BenchmarkingSection />
          
          {/* Footer Meta Card */}
          <FooterMetaCard />
        </main>
      </div>
      
      {/* Bottom Navigation - Mobile */}
      <BottomNavbar />
    </div>
  )
}