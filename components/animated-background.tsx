"use client"

import { useEffect, useState } from "react"

export default function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; symbol: string }>>([])

  useEffect(() => {
    const mathSymbols = ["∑", "∫", "π", "∞", "√", "∆", "Ω", "α", "β", "γ", "θ", "λ", "μ", "σ", "φ", "ψ"]
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      symbol: mathSymbols[Math.floor(Math.random() * mathSymbols.length)],
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="particle-background">
      {/* Floating particles */}
      {Array.from({ length: 15 }, (_, i) => (
        <div key={`particle-${i}`} className="particle" />
      ))}

      {/* Mathematical symbols */}
      {particles.slice(0, 8).map((particle, index) => (
        <div
          key={`symbol-${particle.id}`}
          className="math-symbol"
          style={{
            top: `${10 + index * 12}%`,
            left: `${5 + (index % 4) * 25}%`,
            animationDelay: `${index * 0.5}s`,
          }}
        >
          {particle.symbol}
        </div>
      ))}

      {/* Geometric shapes */}
      <div className="absolute top-1/4 left-1/4 w-16 h-16 border-2 border-primary/20 rotate-45 geometric-spin" />
      <div
        className="absolute top-3/4 right-1/4 w-12 h-12 border-2 border-accent/20 rounded-full geometric-spin"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-1/4 left-1/3 w-20 h-20 border-2 border-chart-3/20 geometric-spin"
        style={{ animationDelay: "2s" }}
      />
    </div>
  )
}
