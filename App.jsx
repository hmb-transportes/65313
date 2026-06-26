import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster } from 'sonner'
import { Moon, Sun } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import SupportModal from './components/SupportModal'
import Hero from './sections/Hero'
import Promo from './sections/Promo'
import Services from './sections/Services'
import HowItWorks from './sections/HowItWorks'
import AnyDesk from './sections/AnyDesk'
import Guarantee from './sections/Guarantee'
import WhyOFX from './sections/WhyOFX'
import Reviews from './sections/Reviews'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'

function App() {
  const [loading, setLoading] = useState(true)
  const [supportModalOpen, setSupportModalOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  if (loading) {
    return <PageLoader />
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} transition-colors duration-300`}>
      <Navbar onSupportClick={() => setSupportModalOpen(true)} />
      
      {/* Dark Mode Toggle */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-20 right-6 z-40 p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white shadow-lg hover:shadow-xl transition-all"
        title={darkMode ? 'Modo claro' : 'Modo escuro'}
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </motion.button>
      
      <main>
        <Hero onSupportClick={() => setSupportModalOpen(true)} />
        <Promo />
        <Services />
        <HowItWorks />
        <AnyDesk />
        <Guarantee />
        <WhyOFX />
        <Reviews />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
      
      <AnimatePresence>
        {supportModalOpen && (
          <SupportModal onClose={() => setSupportModalOpen(false)} />
        )}
      </AnimatePresence>
      
      <Toaster position="top-right" richColors />
    </div>
  )
}

export default App
