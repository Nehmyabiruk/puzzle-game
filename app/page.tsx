"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Moon, Sun, Brain, Zap, Target, Trophy } from "lucide-react"
import { useTheme } from "next-themes"
import LevelGame from "@/components/level-game"
import LevelComplete from "@/components/level-complete"
import AnimatedBackground from "@/components/animated-background"

type GameState = "menu" | "playing" | "complete"

export default function PuzzleMathApp() {
  const { theme, setTheme } = useTheme()
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null)
  const [gameState, setGameState] = useState<GameState>("menu")
  const [completedLevels, setCompletedLevels] = useState<Set<number>>(new Set([]))
  const [currentScore, setCurrentScore] = useState(0)

  const levels = [
    {
      id: 1,
      title: "Number Patterns",
      difficulty: "Easy",
      description: "Find the missing numbers in sequences",
      icon: "🔢",
      unlocked: true,
    },
    {
      id: 2,
      title: "Mental Math",
      difficulty: "Easy",
      description: "Quick calculations without a calculator",
      icon: "⚡",
      unlocked: completedLevels.has(1),
    },
    {
      id: 3,
      title: "Logic Puzzles",
      difficulty: "Medium",
      description: "Use reasoning to solve complex problems",
      icon: "🧩",
      unlocked: completedLevels.has(2),
    },
    {
      id: 4,
      title: "Geometry Tricks",
      difficulty: "Medium",
      description: "Visual spatial reasoning challenges",
      icon: "📐",
      unlocked: completedLevels.has(3),
    },
    {
      id: 5,
      title: "Algebra Magic",
      difficulty: "Medium",
      description: "Solve equations with creative methods",
      icon: "🎭",
      unlocked: completedLevels.has(4),
    },
    {
      id: 6,
      title: "Probability Games",
      difficulty: "Hard",
      description: "Calculate odds and make predictions",
      icon: "🎲",
      unlocked: completedLevels.has(5),
    },
    {
      id: 7,
      title: "Number Theory",
      difficulty: "Hard",
      description: "Prime numbers and divisibility rules",
      icon: "🔬",
      unlocked: completedLevels.has(6),
    },
    {
      id: 8,
      title: "Calculus Concepts",
      difficulty: "Hard",
      description: "Limits and derivatives simplified",
      icon: "📊",
      unlocked: completedLevels.has(7),
    },
    {
      id: 9,
      title: "Brain Benders",
      difficulty: "Expert",
      description: "Multi-step reasoning challenges",
      icon: "🧠",
      unlocked: completedLevels.has(8),
    },
    {
      id: 10,
      title: "Math Olympiad",
      difficulty: "Expert",
      description: "Competition-level problem solving",
      icon: "🏆",
      unlocked: completedLevels.has(9),
    },
    {
      id: 11,
      title: "Advanced Series",
      difficulty: "Expert",
      description: "Infinite series and advanced algebra",
      icon: "∞",
      unlocked: completedLevels.has(10),
    },
    {
      id: 12,
      title: "Master Level",
      difficulty: "Expert",
      description: "Differential equations and expert combinatorics",
      icon: "🎓",
      unlocked: completedLevels.has(11),
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500"
      case "Medium":
        return "bg-yellow-500"
      case "Hard":
        return "bg-orange-500"
      case "Expert":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const startLevel = (levelId: number) => {
    setSelectedLevel(levelId)
    setGameState("playing")
  }

  const handleLevelComplete = () => {
    if (selectedLevel) {
      setCompletedLevels((prev) => new Set([...prev, selectedLevel]))
      setGameState("complete")
    }
  }

  const handleNextLevel = () => {
    if (selectedLevel && selectedLevel < 12) {
      setSelectedLevel(selectedLevel + 1)
      setGameState("playing")
    }
  }

  const handleRetryLevel = () => {
    setGameState("playing")
  }

  const backToMenu = () => {
    setGameState("menu")
    setSelectedLevel(null)
  }

  if (gameState === "playing" && selectedLevel) {
    return <LevelGame levelId={selectedLevel} onBack={backToMenu} onComplete={handleLevelComplete} />
  }

  if (gameState === "complete" && selectedLevel) {
    return (
      <LevelComplete
        levelId={selectedLevel}
        score={currentScore}
        onNextLevel={handleNextLevel}
        onRetryLevel={handleRetryLevel}
        onBackToLevels={backToMenu}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center float-animation glow-border">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground holographic-text">Puzzle Math</h1>
              <p className="text-sm text-muted-foreground">Challenge Your Mind</p>
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="simple-theme-toggle"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 relative">
        <div className="container mx-auto text-center">
          <div className="bounce-in">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4 neon-flicker">
              Master Math Through
              <span className="text-primary block holographic-text">Puzzles & Tricks</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Unlock the secrets of mathematics with 12 challenging levels designed to boost your problem-solving skills
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-accent geometric-spin">
              <Zap className="w-5 h-5" />
              <span className="font-semibold">Quick Thinking</span>
            </div>
            <div className="flex items-center gap-2 text-accent float-animation" style={{ animationDelay: "0.5s" }}>
              <Target className="w-5 h-5" />
              <span className="font-semibold">Precision</span>
            </div>
            <div className="flex items-center gap-2 text-accent pulse-glow">
              <Trophy className="w-5 h-5" />
              <span className="font-semibold">Achievement</span>
            </div>
          </div>
        </div>
      </section>

      {/* Level Selection */}
      <section className="py-8 px-4 relative">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground holographic-text">
            Choose Your Challenge
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {levels.map((level) => (
              <Card
                key={level.id}
                className={`level-card cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg glow-border ${
                  !level.unlocked ? "opacity-60 pointer-events-none" : ""
                } ${selectedLevel === level.id ? "ring-2 ring-primary pulse-glow" : ""}`}
                onClick={() => level.unlocked && startLevel(level.id)}
              >
                <CardHeader className="text-center pb-2">
                  <div className="text-4xl mb-2 float-animation" style={{ animationDelay: `${level.id * 0.1}s` }}>
                    {level.icon}
                  </div>
                  <CardTitle className="text-lg">{level.title}</CardTitle>
                  <CardDescription className="text-sm">{level.description}</CardDescription>
                </CardHeader>

                <CardContent className="pt-2">
                  <div className="flex items-center justify-between">
                    <Badge className={`${getDifficultyColor(level.difficulty)} text-white`}>{level.difficulty}</Badge>
                    <div className="text-2xl font-bold text-primary number-cascade">{level.id}</div>
                  </div>

                  {!level.unlocked && (
                    <div className="mt-3 text-center">
                      <Badge variant="secondary" className="text-xs">
                        🔒 Locked
                      </Badge>
                    </div>
                  )}

                  {completedLevels.has(level.id) && (
                    <div className="mt-3 text-center">
                      <Badge variant="default" className="text-xs bg-green-500 success-burst">
                        ✓ Completed
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8 px-4 relative">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>Challenge yourself • Learn through play • Master mathematics</p>
        </div>
      </footer>
    </div>
  )
}
