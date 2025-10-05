'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-4xl w-full text-center space-y-8 relative z-10">
        {/* Animated Header */}
        <div
          className={`space-y-4 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            Hello There
          </h1>
          <div className="text-2xl md:text-4xl text-gray-200 space-y-2">
            <p className="font-light">Welcome to</p>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 font-extrabold text-6xl md:text-8xl py-2">
              VL Drive
            </p>
          </div>
          <p className="text-xl md:text-2xl text-gray-400 mt-6 font-light">
            The File Sharing Service, Made By{' '}
            <span className="text-blue-400 font-semibold hover:text-blue-300 transition-colors">Perpelix</span>
          </p>
        </div>

        {/* Animated Features */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 transition-all duration-1000 delay-300 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="group bg-gray-800/30 backdrop-blur-xl p-8 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10">
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">⚡</div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">Lightning Fast</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Direct downloads without preview pages, optimized for speed</p>
          </div>

          <div className="group bg-gray-800/30 backdrop-blur-xl p-8 rounded-xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10">
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🔒</div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">Secure</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Token-based authentication with enterprise-grade encryption</p>
          </div>

          <div className="group bg-gray-800/30 backdrop-blur-xl p-8 rounded-xl border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10">
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">📁</div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">Easy Sharing</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Simple, shareable links for instant file access anywhere</p>
          </div>
        </div>

        {/* CTA Button */}
        <div
          className={`mt-12 transition-all duration-1000 delay-500 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <Link
            href="/admin/login"
            className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all hover:scale-105 shadow-lg shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-500/40"
          >
            <span>Get Started</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <p className="text-gray-500 text-sm mt-4">No credit card required • Free to use</p>
        </div>

        {/* Floating particles animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-pulse-slow"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                background: i % 2 === 0 ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 3 + 2}s`,
              }}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-0 right-0 text-center text-gray-600 text-sm">
          <p>© 2025 VL Drive. Built with Next.js & Tailwind CSS</p>
        </div>
      </div>
    </div>
  )
}
