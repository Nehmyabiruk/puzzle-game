"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Eye, EyeOff, ChevronRight } from "lucide-react"

interface ProgressiveHintSystemProps {
  hints: string[]
  onHintUsed: (hintLevel: number) => void
  disabled?: boolean
}

export default function ProgressiveHintSystem({ hints, onHintUsed, disabled }: ProgressiveHintSystemProps) {
  const [currentHintLevel, setCurrentHintLevel] = useState(0)
  const [showHints, setShowHints] = useState(false)

  const revealNextHint = () => {
    if (currentHintLevel < hints.length) {
      setCurrentHintLevel(currentHintLevel + 1)
      setShowHints(true)
      onHintUsed(currentHintLevel + 1)
    }
  }

  const toggleHints = () => {
    setShowHints(!showHints)
  }

  if (hints.length === 0) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          onClick={revealNextHint}
          disabled={disabled || currentHintLevel >= hints.length}
          className="flex items-center gap-2"
        >
          <Lightbulb className="w-4 h-4" />
          {currentHintLevel === 0 ? "Get Hint" : `Next Hint (${currentHintLevel + 1}/${hints.length})`}
        </Button>

        {currentHintLevel > 0 && (
          <Button variant="ghost" size="sm" onClick={toggleHints} className="flex items-center gap-2">
            {showHints ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showHints ? "Hide" : "Show"} Hints
          </Button>
        )}

        {currentHintLevel > 0 && (
          <Badge variant="secondary" className="text-xs">
            {currentHintLevel} hint{currentHintLevel > 1 ? "s" : ""} used
          </Badge>
        )}
      </div>

      {showHints && currentHintLevel > 0 && (
        <div className="space-y-2">
          {hints.slice(0, currentHintLevel).map((hint, index) => (
            <Card key={index} className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="text-xs mt-0.5 bg-blue-100 dark:bg-blue-900">
                    {index + 1}
                  </Badge>
                  <div className="flex-1">
                    <p className="text-sm text-blue-800 dark:text-blue-200">{hint}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {currentHintLevel < hints.length && (
            <div className="flex items-center justify-center py-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={revealNextHint}
                disabled={disabled}
                className="text-muted-foreground hover:text-foreground"
              >
                Need more help? <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
