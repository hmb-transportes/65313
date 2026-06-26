import { motion } from 'framer-motion'

const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        {/* Animated Logo with Shimmer Effect */}
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative mb-4"
        >
          <div className="text-8xl font-black font-outfit text-gradient animate-shimmer">
            OFX
          </div>
          
          {/* Glow Effect */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 -z-10 bg-ofx-red/20 blur-3xl rounded-full"
          />
        </motion.div>

        {/* Tagline with fade in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 font-ibm-plex text-lg"
        >
          Soluções inteligentes. Resultados reais.
        </motion.div>

        {/* Loading Bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="mt-8 h-1 bg-gray-200 rounded-full overflow-hidden"
        >
          <motion.div
            animate={{
              x: ['-100%', '100%']
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear"
            }}
            className="h-full bg-gradient-to-r from-ofx-red to-ofx-red-dark w-full"
          />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default PageLoader
