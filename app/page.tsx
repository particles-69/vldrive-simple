'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-black to-purple-950 opacity-50" />

      {/* Mouse follower gradient */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-3xl transition-all duration-300 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, rgba(139,92,246,0.2) 50%, transparent 100%)',
          left: mousePosition.x - 250,
          top: mousePosition.y - 250,
        }}
      />

      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="max-w-6xl w-full text-center space-y-12 relative z-10">
        {/* Main heading with epic animation */}
        <div
          className={`space-y-6 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <div className="relative inline-block">
            <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 mb-6 tracking-tight animate-gradient-x">
              VL DRIVE
            </h1>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-lg blur-2xl opacity-30 group-hover:opacity-50 transition duration-1000" />
          </div>

          <p className="text-2xl md:text-4xl text-gray-300 font-light tracking-wide">
            The Ultimate File Sharing Experience
          </p>

          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Lightning-fast downloads • Enterprise security • Powered by{' '}
            <a
              href="https://veelscp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 font-bold hover:from-blue-300 hover:to-purple-400 transition-all"
            >
              Veel Scenepacks
            </a>
          </p>
        </div>

        {/* Feature cards with glass morphism */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 transition-all duration-1000 delay-200 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          {[
            { icon: '⚡', title: 'Instant Downloads', desc: 'Direct links with no preview delays', color: 'from-blue-600 to-cyan-600' },
            { icon: '🛡️', title: 'Military Grade Security', desc: 'AES-256 encryption & JWT tokens', color: 'from-purple-600 to-pink-600' },
            { icon: '🚀', title: 'Cloud Integration', desc: 'Seamless Google Drive connectivity', color: 'from-green-600 to-emerald-600' },
          ].map((feature, i) => (
            <div
              key={i}
              className="group relative"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500`} />
              <div className="relative h-full bg-black/90 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className={`mt-16 space-y-6 transition-all duration-1000 delay-400 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <Link
            href="/admin/login"
            className="group relative inline-flex items-center gap-3 px-12 py-5 text-xl font-bold text-white overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transition-all duration-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 blur-xl opacity-50 group-hover:opacity-75 transition-all duration-300" />
            <span className="relative">Start Sharing Now</span>
            <span className="relative group-hover:translate-x-2 transition-transform duration-300">→</span>
          </Link>

          <p className="text-sm text-gray-600">
            No registration required • Unlimited storage • Free forever
          </p>
        </div>

        {/* Stats section */}
        <div
          className={`grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16 transition-all duration-1000 delay-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          {[
            { value: '100M+', label: 'Files Shared' },
            { value: '99.9%', label: 'Uptime' },
            { value: '10ms', label: 'Avg Speed' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              background: i % 3 === 0
                ? 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)'
                : i % 3 === 1
                ? 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 20 + 20}s`,
            }}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-0 right-0 text-center z-10">
        <p className="text-gray-600 text-sm">
          © 2025 VL Drive • A Product of{' '}
          <a
            href="https://veelscp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
          >
            Veel Scenepacks
          </a>
          {' '}• Built with Next.js & AI
        </p>
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          33% {
            transform: translate(30px, -30px) rotate(120deg);
          }
          66% {
            transform: translate(-20px, 20px) rotate(240deg);
          }
        }

        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }

        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  )
}
