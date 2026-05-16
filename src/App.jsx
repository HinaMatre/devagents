import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AgentPage from './pages/AgentPage'
import BattleModeLanding from './pages/BattleModelLanding'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <div className='min-h-screen transition-theme dark:bg-surface bg-grey-50'>
        <ScrollToTop />
        <Routes>
          {/* Battle Mode — full-screen, own layout */}
          <Route path="/battle" element={<BattleModeLanding />} />
          {/* Main app layout */}
          <Route path="*" element={
            <>
              <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
              <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <main className="pt-14 lg:pl-60">
                <div className="p-4 sm:p-6 lg:p-8">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/agent/:id" element={<AgentPage />} />
                  </Routes>
                </div>
              </main>
            </>
          } />
        </Routes>
      </div>
    </>
  )
}

export default App
