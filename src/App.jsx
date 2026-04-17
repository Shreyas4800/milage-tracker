import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import MileageForm from './components/MileageForm'
import Footer from './components/Footer'
import Home from './pages/Home'
import DashboardPage from './pages/Dashboard'
import LoadingScreen from './components/LoadingScreen'
import { useMileageCalculator } from './hooks/useMileageCalculator'
import { useLocalStorage, getMileageStats, getSmartWarnings } from './hooks/useLocalStorage'

export default function App() {
  const [entries, setEntries] = useLocalStorage('mileageEntries', [])
  const [preferences, setPreferences] = useLocalStorage('mileagePreferences', {
    theme: 'dark',
    soundEnabled: false,
  })
  const [activePage, setActivePage] = useState('home')
  const [showForm, setShowForm] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { calculateEntry, getDefaultMode, getReferenceHint, hasFullTankBaseline } = useMileageCalculator()

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = preferences?.theme === 'light' ? 'light' : 'dark'
  }, [preferences?.theme])

  const stats = getMileageStats(entries)
  const warnings = getSmartWarnings(entries)

  const playClickSound = () => {
    if (!preferences?.soundEnabled) return

    try {
      const context = new window.AudioContext()
      const oscillator = context.createOscillator()
      const gainNode = context.createGain()

      oscillator.type = 'square'
      oscillator.frequency.setValueAtTime(160, context.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(100, context.currentTime + 0.1)

      gainNode.gain.setValueAtTime(0.09, context.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12)

      oscillator.connect(gainNode)
      gainNode.connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + 0.12)
    } catch (error) {
      // Sound is optional and should never block app interactions.
    }
  }

  const openForm = () => {
    playClickSound()
    setShowForm(true)
  }

  const handleAddEntry = (newEntry) => {
    const entry = {
      ...newEntry,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    }
    setEntries([...entries, entry])
    setShowForm(false)
    setActivePage('dashboard')
  }

  const handleDeleteEntry = (id) => {
    setEntries(entries.filter((entry) => entry.id !== id))
  }

  const handleThemeToggle = () => {
    setPreferences((prev) => ({
      ...prev,
      theme: prev?.theme === 'light' ? 'dark' : 'light',
    }))
  }

  const handleSoundToggle = () => {
    setPreferences((prev) => ({
      ...prev,
      soundEnabled: !prev?.soundEnabled,
    }))
  }

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-carbon text-slate-100">
      <Navbar
        activePage={activePage}
        onPageChange={setActivePage}
        onAddClick={openForm}
        entryCount={entries.length}
        theme={preferences?.theme || 'dark'}
        soundEnabled={Boolean(preferences?.soundEnabled)}
        onThemeToggle={handleThemeToggle}
        onSoundToggle={handleSoundToggle}
      />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="pt-20"
      >
        <AnimatePresence mode="wait">
          {activePage === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
            >
              <Home
                onAddClick={openForm}
                onGoDashboard={() => setActivePage('dashboard')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
            >
              <DashboardPage
                entries={entries}
                stats={stats}
                warnings={warnings}
                onAddClick={openForm}
                onDeleteEntry={handleDeleteEntry}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {showForm && (
          <MileageForm
            onSubmit={handleAddEntry}
            onCancel={() => setShowForm(false)}
            previousEntry={entries[entries.length - 1]}
            entries={entries}
            defaultMode={getDefaultMode()}
            getReferenceHint={getReferenceHint}
            hasFullTankBaseline={hasFullTankBaseline(entries)}
            onButtonTapSound={playClickSound}
          />
        )}

        <Footer />
      </motion.main>
    </div>
  )
}
