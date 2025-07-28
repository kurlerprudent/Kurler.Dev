'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 100)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text])

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="inline-block"
    >
      {displayedText}
      {currentIndex < text.length && (
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="ml-1"
        >
          |
        </motion.span>
      )}
    </motion.span>
  )
}

export default function Hero() {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-900"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#1f2937',
        color: '#ffffff'
      }}
    >
      {/* Background gradient overlay */}
      <div 
        className="absolute inset-0 firebase-gradient opacity-10"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, #FFA611 0%, #F5820D 100%)',
          opacity: 0.1
        }}
      />
      
      {/* Animated background elements */}
      <motion.div
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-32 h-32 border-2 border-firebase-primary opacity-20 rounded-full"
      />
      
      <motion.div
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
        className="absolute bottom-20 left-20 w-24 h-24 border-2 border-firebase-secondary opacity-20 clip-path-fan"
      />

      <div 
        className="container mx-auto px-6 text-center z-10"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
          textAlign: 'center',
          position: 'relative',
          zIndex: 10
        }}
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
          style={{ marginBottom: '2rem' }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: '#ffffff'
            }}
          >
            <span style={{ color: '#ffffff' }}>Hi, I&apos;m </span>
            <span 
              className="firebase-gradient bg-clip-text text-transparent"
              style={{
                background: 'linear-gradient(135deg, #FFA611 0%, #F5820D 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent'
              }}
            >
              <TypewriterText text="Obed Sarkodie" delay={0.5} />
            </span>
          </motion.h1>
          
          <motion.h2
            className="text-2xl md:text-3xl text-gray-300 mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              color: '#d1d5db',
              marginBottom: '2rem'
            }}
          >
            <TypewriterText text="Software Engineer & Digital Innovator" delay={2} />
          </motion.h2>
          
          <motion.p
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            style={{
              fontSize: '1.125rem',
              color: '#9ca3af',
              maxWidth: '42rem',
              margin: '0 auto 3rem auto',
              lineHeight: '1.7'
            }}
          >
            I craft exceptional digital experiences that blend cutting-edge technology 
            with intuitive design. Passionate about creating solutions that make a difference.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 2 }}
          className="flex flex-col md:flex-row gap-6 justify-center"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 firebase-gradient text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            style={{
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #FFA611 0%, #F5820D 100%)',
              color: '#ffffff',
              fontWeight: '600',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s ease',
              fontSize: '1rem',
              minWidth: '150px'
            }}
          >
            View My Work
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-firebase-primary text-firebase-primary font-semibold rounded-lg hover:bg-firebase-primary hover:text-white transition-all duration-300"
            style={{
              padding: '1rem 2rem',
              backgroundColor: 'transparent',
              color: '#FFA611',
              fontWeight: '600',
              borderRadius: '0.5rem',
              border: '2px solid #FFA611',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '1rem',
              minWidth: '150px'
            }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-firebase-primary rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-firebase-primary rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
