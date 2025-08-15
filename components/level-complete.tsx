"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Star, ArrowRight, RotateCcw, BookOpen } from "lucide-react"

interface LevelCompleteProps {
  levelId: number
  score: number
  onNextLevel: () => void
  onRetryLevel: () => void
  onBackToLevels: () => void
}

export default function LevelComplete({
  levelId,
  score,
  onNextLevel,
  onRetryLevel,
  onBackToLevels,
}: LevelCompleteProps) {
  const getPerformanceRating = (score: number) => {
    if (score >= 28)
      return {
        rating: "Perfect Master!",
        stars: 3,
        color: "text-yellow-500",
        message: "Flawless execution without hints!",
      }
    if (score >= 24)
      return {
        rating: "Excellent!",
        stars: 3,
        color: "text-yellow-500",
        message: "Outstanding problem-solving skills!",
      }
    if (score >= 18)
      return { rating: "Great Job!", stars: 2, color: "text-blue-500", message: "Strong mathematical thinking!" }
    if (score >= 12)
      return { rating: "Well Done!", stars: 2, color: "text-green-500", message: "Good progress, keep practicing!" }
    if (score >= 6)
      return { rating: "Nice Try!", stars: 1, color: "text-orange-500", message: "You're learning, don't give up!" }
    return { rating: "Keep Trying!", stars: 1, color: "text-gray-500", message: "Practice makes perfect!" }
  }

  const performance = getPerformanceRating(score)

  const getNextLevelPreview = (levelId: number) => {
    const previews = {
      1: "Get ready for Mental Math challenges!",
      2: "Logic Puzzles await your reasoning skills!",
      3: "Geometry will test your spatial thinking!",
      4: "Algebra introduces variables and equations!",
      5: "Probability explores chance and statistics!",
      6: "Number Theory dives into prime numbers!",
      7: "Calculus introduces limits and derivatives!",
      8: "Brain Teasers challenge creative thinking!",
      9: "Math Olympiad - the ultimate test!",
    }
    return previews[levelId as keyof typeof previews] || "More challenges ahead!"
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md bounce-in">
        <CardHeader className="text-center">
          <div className="text-6xl mb-4">
            <Trophy className="w-16 h-16 mx-auto text-yellow-500 float-animation" />
          </div>
          <CardTitle className="text-2xl holographic-text">Level {levelId} Complete!</CardTitle>
          <CardDescription className="text-lg">{performance.message}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Score Display */}
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2 neon-flicker">{score}</div>
            <div className="text-muted-foreground">Points Earned</div>
          </div>

          {/* Performance Rating */}
          <div className="text-center">
            <div className={`text-xl font-semibold mb-2 ${performance.color}`}>{performance.rating}</div>
            <div className="flex justify-center gap-1">
              {Array.from({ length: 3 }, (_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${
                    i < performance.stars ? "text-yellow-500 fill-yellow-500 pulse-glow" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Achievement Badge */}
          <div className="text-center">
            <Badge variant="secondary" className="text-sm px-4 py-2 success-burst">
              Level {levelId} Master
            </Badge>
          </div>

          {/* Next Level Preview */}
          {levelId < 10 && (
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-1">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">Coming Next:</span>
              </div>
              <p className="text-sm text-muted-foreground">{getNextLevelPreview(levelId)}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            {levelId < 10 && (
              <Button onClick={onNextLevel} className="w-full pulse-glow glow-border">
                Next Level
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}

            <Button onClick={onRetryLevel} variant="outline" className="w-full bg-transparent">
              <RotateCcw className="w-4 h-4 mr-2" />
              Retry for Better Score
            </Button>

            <Button onClick={onBackToLevels} variant="ghost" className="w-full">
              Back to Level Selection
            </Button>
          </div>

          {/* Completion Message */}
          {levelId === 10 && (
            <div className="text-center p-4 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
              <h3 className="font-bold text-lg mb-2 holographic-text">🎉 Congratulations! 🎉</h3>
              <p className="text-sm">
                You've completed all 10 levels of Puzzle Math! You're now a certified math puzzle master!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
