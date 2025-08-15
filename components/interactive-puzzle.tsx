"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface InteractivePuzzleProps {
  type: "geometry" | "algebra" | "probability"
  data: any
  onAnswer: (answer: string | number) => void
  disabled?: boolean
}

export default function InteractivePuzzle({ type, data, onAnswer, disabled }: InteractivePuzzleProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null)

  if (type === "geometry") {
    return (
      <div className="space-y-4">
        <div className="bg-muted/50 p-6 rounded-lg">
          <svg viewBox="0 0 300 200" className="w-full h-48 mx-auto">
            {data.shape === "triangle" && (
              <>
                <polygon points="150,20 50,160 250,160" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="150" y="15" textAnchor="middle" className="text-sm fill-current">
                  A
                </text>
                <text x="45" y="175" textAnchor="middle" className="text-sm fill-current">
                  B
                </text>
                <text x="255" y="175" textAnchor="middle" className="text-sm fill-current">
                  C
                </text>
                {data.angles && (
                  <>
                    <text x="70" y="150" className="text-xs fill-primary">
                      {data.angles.B}°
                    </text>
                    <text x="230" y="150" className="text-xs fill-primary">
                      {data.angles.C}°
                    </text>
                    <text x="150" y="40" className="text-xs fill-accent">
                      ?
                    </text>
                  </>
                )}
              </>
            )}
            {data.shape === "circle" && (
              <>
                <circle cx="150" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="90" y1="100" x2="210" y2="100" stroke="currentColor" strokeWidth="1" />
                <text x="150" y="105" textAnchor="middle" className="text-sm fill-current">
                  {data.radius || "r"}
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {data.options?.map((option: number, index: number) => (
            <Button
              key={index}
              variant={selectedAnswer === option ? "default" : "outline"}
              onClick={() => {
                setSelectedAnswer(option)
                onAnswer(option)
              }}
              disabled={disabled}
              className="h-12"
            >
              {option}°
            </Button>
          ))}
        </div>
      </div>
    )
  }

  if (type === "algebra") {
    return (
      <div className="space-y-4">
        <div className="bg-muted/50 p-6 rounded-lg text-center">
          <div className="text-2xl font-mono mb-4">{data.equation}</div>
          {data.steps && (
            <div className="space-y-2 text-sm text-muted-foreground">
              {data.steps.map((step: string, index: number) => (
                <div key={index} className="font-mono">
                  {step}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {data.options?.map((option: number, index: number) => (
            <Button
              key={index}
              variant={selectedAnswer === option ? "default" : "outline"}
              onClick={() => {
                setSelectedAnswer(option)
                onAnswer(option)
              }}
              disabled={disabled}
              className="h-12"
            >
              x = {option}
            </Button>
          ))}
        </div>
      </div>
    )
  }

  if (type === "probability") {
    return (
      <div className="space-y-4">
        <div className="bg-muted/50 p-6 rounded-lg">
          <div className="grid grid-cols-6 gap-1 mb-4">
            {Array.from({ length: 36 }, (_, i) => (
              <div
                key={i}
                className="aspect-square bg-background border border-border rounded flex items-center justify-center text-xs"
              >
                {Math.floor(i / 6) + 1},{(i % 6) + 1}
              </div>
            ))}
          </div>
          <p className="text-sm text-center text-muted-foreground">All possible outcomes when rolling two dice</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {data.options?.map((option: string, index: number) => (
            <Button
              key={index}
              variant={selectedAnswer === option ? "default" : "outline"}
              onClick={() => {
                setSelectedAnswer(option)
                onAnswer(option)
              }}
              disabled={disabled}
              className="h-12"
            >
              {option}
            </Button>
          ))}
        </div>
      </div>
    )
  }

  return null
}
