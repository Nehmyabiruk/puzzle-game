"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { ArrowLeft, CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react"
import InteractivePuzzle from "./interactive-puzzle"
import InstructionsModal from "./instructions-modal"
import ProgressiveHintSystem from "./progressive-hint-system"
import SuccessAnimation from "./success-animation"

interface LevelGameProps {
  levelId: number
  onBack: () => void
  onComplete: () => void
}

interface Puzzle {
  id: number
  question: string
  answer: string | number
  hints: string[]
  explanation: string
  type:
    | "sequence"
    | "calculation"
    | "logic"
    | "geometry"
    | "algebra"
    | "probability"
    | "theory"
    | "calculus"
    | "brain"
    | "olympiad"
  interactive?: boolean
  interactiveData?: any
}

const levelPuzzles: Record<number, Puzzle[]> = {
  1: [
    {
      id: 1,
      question: "What comes next in the sequence: 2, 4, 8, 16, ?",
      answer: 32,
      hints: [
        "Look at how each number relates to the previous one",
        "Each number is double the previous one",
        "This is a geometric sequence with ratio 2",
      ],
      explanation:
        "This is a geometric sequence where each term is multiplied by 2: 2 × 2 = 4, 4 × 2 = 8, 8 × 2 = 16, 16 × 2 = 32",
      type: "sequence",
    },
    {
      id: 2,
      question: "Find the missing number: 1, 1, 2, 3, 5, 8, ?",
      answer: 13,
      hints: [
        "Look at how each number is formed from the previous numbers",
        "Try adding consecutive pairs: 1+1=2, 1+2=3, 2+3=5...",
        "This is the famous Fibonacci sequence",
      ],
      explanation:
        "This is the Fibonacci sequence where each number equals the sum of the two preceding numbers: 5 + 8 = 13",
      type: "sequence",
    },
    {
      id: 3,
      question: "Complete the pattern: 100, 81, 64, 49, ?",
      answer: 36,
      hints: [
        "These numbers might be perfect squares",
        "Try taking the square root of each number",
        "The sequence is 10², 9², 8², 7², so next is 6²",
      ],
      explanation: "These are perfect squares in descending order: 10² = 100, 9² = 81, 8² = 64, 7² = 49, 6² = 36",
      type: "sequence",
    },
  ],
  2: [
    {
      id: 1,
      question: "Calculate quickly: 25 × 25",
      answer: 625,
      hints: [
        "This is asking for 25 squared",
        "Try using the pattern (a + b)² = a² + 2ab + b²",
        "25 = 20 + 5, so (20 + 5)² = 400 + 200 + 25",
      ],
      explanation: "25² = (20 + 5)² = 20² + 2(20)(5) + 5² = 400 + 200 + 25 = 625",
      type: "calculation",
    },
    {
      id: 2,
      question: "What is 15% of 80?",
      answer: 12,
      hints: [
        "15% means 15 out of 100, or 15/100 = 0.15",
        "You can also think of 15% as 10% + 5%",
        "10% of 80 is 8, and 5% is half of 10%, so 5% of 80 is 4",
      ],
      explanation: "15% of 80 = 0.15 × 80 = 12. Or: 10% of 80 = 8, 5% of 80 = 4, so 15% = 8 + 4 = 12",
      type: "calculation",
    },
    {
      id: 3,
      question: "Solve: 144 ÷ 12 + 7 × 3",
      answer: 33,
      hints: [
        "Remember the order of operations: PEMDAS/BODMAS",
        "Do multiplication and division first, from left to right",
        "Then do addition and subtraction from left to right",
      ],
      explanation: "Following order of operations: 144 ÷ 12 = 12, 7 × 3 = 21, then 12 + 21 = 33",
      type: "calculation",
    },
  ],
  3: [
    {
      id: 1,
      question: "If all roses are flowers and some flowers are red, can we conclude that some roses are red?",
      answer: "no",
      hints: [
        "Think about what we can definitively conclude from the given statements",
        "All roses are flowers, but not all flowers are roses",
        "Some flowers are red, but they might not include roses",
      ],
      explanation:
        "We cannot conclude this. While all roses are flowers, we don't know if any roses are among the red flowers.",
      type: "logic",
    },
    {
      id: 2,
      question: "A farmer has 17 sheep. All but 9 die. How many sheep are left?",
      answer: 9,
      hints: [
        "Read carefully - 'all but 9' means 9 remain alive",
        "Subtract the number of dead sheep from the total",
        "17 - (17 - 9) = 9",
      ],
      explanation: "If all but 9 die, then 9 sheep are left alive.",
      type: "logic",
    },
    {
      id: 3,
      question: "What number comes next: 1, 4, 9, 16, 25, ?",
      answer: 36,
      hints: ["These are perfect squares: 1², 2², 3², 4², 5², ?", "The next square number after 25 is 6²", "6² = 36"],
      explanation: "The next perfect square is 6² = 36",
      type: "logic",
    },
  ],
  4: [
    {
      id: 1,
      question: "Find the missing angle in this triangle:",
      answer: 60,
      hints: [
        "The sum of angles in a triangle is always 180°",
        "Subtract the known angles from 180°",
        "180° - 70° - 50° = 60°",
      ],
      explanation: "180° - 70° - 50° = 60°",
      type: "geometry",
      interactive: true,
      interactiveData: {
        shape: "triangle",
        angles: { B: 70, C: 50 },
        options: [60, 65, 70, 55],
      },
    },
    {
      id: 2,
      question: "What is the area of a circle with radius 5?",
      answer: "78.54",
      hints: ["Use the formula A = πr². Remember π ≈ 3.14159", "Calculate π × 5²", "π × 25 ≈ 78.54"],
      explanation: "A = π × 5² = π × 25 ≈ 78.54 square units",
      type: "geometry",
    },
    {
      id: 3,
      question: "How many sides does a polygon have if each interior angle is 144°?",
      answer: 10,
      hints: [
        "Use the formula: interior angle = (n-2) × 180° / n",
        "Set up the equation and solve for n",
        "144 = (n-2) × 180 / n",
      ],
      explanation: "144 = (n-2) × 180 / n. Solving: 144n = 180n - 360, so 36n = 360, n = 10",
      type: "geometry",
    },
  ],
  5: [
    {
      id: 1,
      question: "Solve for x:",
      answer: 7,
      hints: [
        "Isolate x by performing the same operation on both sides",
        "Subtract 5 from both sides first",
        "Then divide by 3",
      ],
      explanation: "3x + 5 = 26, so 3x = 21, therefore x = 7",
      type: "algebra",
      interactive: true,
      interactiveData: {
        equation: "3x + 5 = 26",
        steps: ["3x + 5 = 26", "3x = 26 - 5", "3x = 21"],
        options: [7, 6, 8, 5],
      },
    },
    {
      id: 2,
      question: "If f(x) = 2x² - 3x + 1, what is f(4)?",
      answer: 21,
      hints: ["Substitute x = 4 into the function", "Calculate each term separately", "2(4)² - 3(4) + 1"],
      explanation: "f(4) = 2(4)² - 3(4) + 1 = 2(16) - 12 + 1 = 32 - 12 + 1 = 21",
      type: "algebra",
    },
    {
      id: 3,
      question: "Solve the system: x + y = 10, x - y = 2",
      answer: "6,4",
      hints: ["Add the equations to eliminate y", "Then substitute back to find x", "x + y = 10, x - y = 2"],
      explanation: "Adding: 2x = 12, so x = 6. Substituting: 6 + y = 10, so y = 4",
      type: "algebra",
    },
  ],
  6: [
    {
      id: 1,
      question: "What's the probability of rolling a sum of 7 with two dice?",
      answer: "1/6",
      hints: [
        "Count the favorable outcomes and divide by total possible outcomes",
        "Favorable outcomes: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1)",
        "Total outcomes = 36",
      ],
      explanation:
        "Favorable outcomes: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 ways. Total outcomes = 36. So 6/36 = 1/6",
      type: "probability",
      interactive: true,
      interactiveData: {
        options: ["1/6", "1/12", "1/9", "1/8"],
      },
    },
    {
      id: 2,
      question: "A bag has 3 red, 4 blue, and 5 green balls. What's the probability of drawing a blue ball?",
      answer: "1/3",
      hints: [
        "Probability = favorable outcomes / total outcomes",
        "Favorable outcomes: 4 blue balls",
        "Total outcomes: 12 balls",
      ],
      explanation: "P(blue) = 4 blue balls / 12 total balls = 4/12 = 1/3",
      type: "probability",
    },
    {
      id: 3,
      question: "If you flip a coin 3 times, what's the probability of getting exactly 2 heads?",
      answer: "3/8",
      hints: [
        "Use combinations: C(3,2) and consider all possible outcomes",
        "Favorable outcomes: HHT, HTH, THH",
        "Total outcomes = 2³ = 8",
      ],
      explanation: "Favorable: HHT, HTH, THH = 3 ways. Total outcomes = 2³ = 8. So 3/8",
      type: "probability",
    },
  ],
  7: [
    {
      id: 1,
      question: "What is the smallest prime number greater than 50?",
      answer: 53,
      hints: [
        "Check divisibility by small primes: 2, 3, 5, 7...",
        "51 is divisible by 3",
        "52 is divisible by 2",
        "53 is not divisible by any of these",
      ],
      explanation: "51 = 3×17, 52 = 4×13, 53 is prime (not divisible by 2,3,5,7)",
      type: "theory",
    },
    {
      id: 2,
      question: "How many positive divisors does 60 have?",
      answer: 12,
      hints: [
        "Find the prime factorization first: 60 = 2² × 3¹ × 5¹",
        "Use the formula for finding divisors: (a+1)(b+1)(c+1)...",
        "60 = 2² × 3¹ × 5¹",
      ],
      explanation: "60 = 2² × 3¹ × 5¹. Number of divisors = (2+1)(1+1)(1+1) = 3×2×2 = 12",
      type: "theory",
    },
    {
      id: 3,
      question: "What is the GCD of 48 and 18?",
      answer: 6,
      hints: [
        "Use the Euclidean algorithm or find common factors",
        "Prime factorization: 48 = 2⁴ × 3, 18 = 2 × 3²",
        "Common factors: 2¹ × 3¹",
      ],
      explanation: "48 = 2⁴ × 3, 18 = 2 × 3². GCD = 2¹ × 3¹ = 6",
      type: "theory",
    },
  ],
  8: [
    {
      id: 1,
      question: "What is the limit of (x² - 4)/(x - 2) as x approaches 2?",
      answer: 4,
      hints: [
        "Factor the numerator and simplify before taking the limit",
        "Numerator: x² - 4 = (x + 2)(x - 2)",
        "Simplify: (x + 2)(x - 2)/(x - 2) = x + 2",
      ],
      explanation: "(x² - 4)/(x - 2) = (x + 2)(x - 2)/(x - 2) = x + 2. As x → 2, limit = 4",
      type: "calculus",
    },
    {
      id: 2,
      question: "What is the derivative of f(x) = 3x² + 2x - 1?",
      answer: "6x+2",
      hints: [
        "Use the power rule: d/dx(xⁿ) = nxⁿ⁻¹",
        "Apply to each term: 3x² → 6x, 2x → 2",
        "Constant term disappears",
      ],
      explanation: "f'(x) = 3(2x) + 2(1) - 0 = 6x + 2",
      type: "calculus",
    },
    {
      id: 3,
      question: "Find the critical points of f(x) = x³ - 3x² + 2",
      answer: "0,2",
      hints: ["Set f'(x) = 0 and solve for x", "f'(x) = 3x² - 6x", "Factor: 3x(x - 2) = 0"],
      explanation: "f'(x) = 3x² - 6x = 3x(x - 2) = 0, so x = 0 or x = 2",
      type: "calculus",
    },
  ],
  9: [
    {
      id: 1,
      question: "A clock shows 3:15. What is the angle between the hour and minute hands?",
      answer: 7.5,
      hints: [
        "Hour hand moves 0.5° per minute, minute hand moves 6° per minute",
        "Minute hand at 90°",
        "Hour hand at 90° + 15×0.5°",
      ],
      explanation: "At 3:15: minute hand at 90°, hour hand at 90° + 15×0.5° = 97.5°. Difference = 7.5°",
      type: "brain",
    },
    {
      id: 2,
      question: "You have 12 balls, one is heavier. Using a balance scale only 3 times, how do you find it?",
      answer: "divide",
      hints: [
        "Divide into groups of 4 and use process of elimination",
        "Compare two groups first",
        "If balanced, heavy ball is in third group",
      ],
      explanation:
        "Divide into 3 groups of 4. Compare two groups - if balanced, heavy ball is in third group. Continue dividing.",
      type: "brain",
    },
    {
      id: 3,
      question: "What comes next: 2, 6, 12, 20, 30, ?",
      answer: 42,
      hints: [
        "Look at the differences between consecutive terms",
        "Differences: 4, 6, 8, 10, 12...",
        "Next difference is 12, so add to last term",
      ],
      explanation: "Differences: 4, 6, 8, 10, 12... Next difference is 12, so 30 + 12 = 42",
      type: "brain",
    },
  ],
  10: [
    {
      id: 1,
      question: "Find all positive integers n such that n² + n + 41 is a perfect square.",
      answer: 0,
      hints: [
        "Set n² + n + 41 = k² and solve the resulting equation",
        "Rearrange to form a quadratic equation",
        "Use properties of perfect squares",
      ],
      explanation:
        "If n² + n + 41 = k², then (2n+1)² + 163 = (2k)². This gives 163 = (2k-2n-1)(2k+2n+1). Since 163 is prime, only solution is n = 0.",
      type: "olympiad",
    },
    {
      id: 2,
      question: "Prove that √2 is irrational (enter 'proof' if you understand the concept)",
      answer: "proof",
      hints: [
        "Use proof by contradiction - assume √2 = p/q in lowest terms",
        "Square both sides and simplify",
        "Show that p and q must both be even, leading to a contradiction",
      ],
      explanation:
        "Assume √2 = p/q (lowest terms). Then 2q² = p², so p is even. Let p = 2r, then 2q² = 4r², so q² = 2r², making q even too. Contradiction!",
      type: "olympiad",
    },
    {
      id: 3,
      question: "In how many ways can you arrange the letters of MATHEMATICS?",
      answer: 4989600,
      hints: [
        "Use the formula for permutations with repetition: n!/(n₁!×n₂!×...)",
        "MATHEMATICS has 11 letters: M(2), A(2), T(2), H(1), E(1), I(1), C(1), S(1)",
        "Calculate: 11!/(2!×2!×2!)",
      ],
      explanation:
        "MATHEMATICS has 11 letters: M(2), A(2), T(2), H(1), E(1), I(1), C(1), S(1). Answer = 11!/(2!×2!×2!) = 4,989,600",
      type: "olympiad",
    },
  ],
  11: [
    {
      id: 1,
      question: "Find the sum of the infinite geometric series: 1 + 1/2 + 1/4 + 1/8 + ...",
      answer: 2,
      hints: [
        "This is a geometric series with first term a = 1 and ratio r = 1/2",
        "Use the formula S = a/(1-r) for |r| < 1",
        "S = 1/(1-1/2) = 1/(1/2) = 2",
      ],
      explanation: "For the geometric series with a = 1 and r = 1/2, the sum is S = a/(1-r) = 1/(1-1/2) = 2",
      type: "calculus",
    },
    {
      id: 2,
      question: "What is the coefficient of x³ in the expansion of (2x + 3)⁵?",
      answer: 720,
      hints: [
        "Use the binomial theorem: (a+b)ⁿ = Σ C(n,k) aⁿ⁻ᵏ bᵏ",
        "Find the term where the power of x is 3",
        "C(5,3) × (2x)³ × 3² = 10 × 8x³ × 9",
      ],
      explanation: "Using binomial theorem: C(5,3) × (2x)³ × 3² = 10 × 8x³ × 9 = 720x³",
      type: "algebra",
    },
    {
      id: 3,
      question: "A regular hexagon has side length 6. What is its area?",
      answer: "93.53",
      hints: [
        "A regular hexagon can be divided into 6 equilateral triangles",
        "Area of equilateral triangle = (√3/4) × s²",
        "Total area = 6 × (√3/4) × 6² = 54√3 ≈ 93.53",
      ],
      explanation: "Area = 6 × (√3/4) × 6² = 6 × (√3/4) × 36 = 54√3 ≈ 93.53 square units",
      type: "geometry",
    },
  ],
  12: [
    {
      id: 1,
      question: "Solve the differential equation: dy/dx = y/x, given y(1) = 2",
      answer: "2x",
      hints: [
        "This is a separable differential equation",
        "Separate variables: dy/y = dx/x",
        "Integrate both sides and apply initial condition",
      ],
      explanation: "Separating: dy/y = dx/x. Integrating: ln|y| = ln|x| + C. With y(1) = 2: y = 2x",
      type: "calculus",
    },
    {
      id: 2,
      question: "In how many ways can 8 people sit around a circular table if 2 specific people must sit together?",
      answer: 1440,
      hints: [
        "Treat the 2 people as one unit, so we have 7 units to arrange",
        "Circular arrangements of n objects = (n-1)!",
        "The 2 people can be arranged within their unit in 2! ways",
      ],
      explanation: "Treat 2 people as 1 unit: (7-1)! × 2! = 6! × 2 = 720 × 2 = 1440 ways",
      type: "theory",
    },
    {
      id: 3,
      question: "Find the maximum value of f(x) = x³ - 6x² + 9x + 1 on the interval [0, 4]",
      answer: 5,
      hints: [
        "Find critical points by setting f'(x) = 0",
        "f'(x) = 3x² - 12x + 9 = 3(x² - 4x + 3) = 3(x-1)(x-3)",
        "Check f(0), f(1), f(3), f(4) and find the maximum",
      ],
      explanation: "Critical points at x = 1, 3. f(0) = 1, f(1) = 5, f(3) = 1, f(4) = 5. Maximum is 5",
      type: "calculus",
    },
  ],
}

export default function LevelGame({ levelId, onBack, onComplete }: LevelGameProps) {
  const [currentPuzzle, setCurrentPuzzle] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [showExplanation, setShowExplanation] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)

  const puzzles = levelPuzzles[levelId] || []
  const currentPuzzleData = puzzles[currentPuzzle]
  const progress = ((currentPuzzle + 1) / puzzles.length) * 100

  const checkAnswer = () => {
    if (!currentPuzzleData) return

    const userAnswerNormalized = userAnswer.toLowerCase().trim()
    const correctAnswer = currentPuzzleData.answer.toString().toLowerCase().trim()

    setAttempts(attempts + 1)

    if (userAnswerNormalized === correctAnswer) {
      setIsCorrect(true)
      setShowExplanation(true)
      setShowSuccess(true)
      const baseScore = 10
      const hintPenalty = hintsUsed * 2
      const attemptPenalty = Math.max(0, (attempts - 1) * 1)
      const earnedScore = Math.max(1, baseScore - hintPenalty - attemptPenalty)
      setScore(score + earnedScore)
    } else {
      setIsCorrect(false)
    }
  }

  const handleInteractiveAnswer = (answer: string | number) => {
    setUserAnswer(answer.toString())
    setTimeout(() => {
      const correctAnswer = currentPuzzleData.answer.toString().toLowerCase().trim()
      const givenAnswer = answer.toString().toLowerCase().trim()

      setAttempts(attempts + 1)

      if (givenAnswer === correctAnswer) {
        setIsCorrect(true)
        setShowExplanation(true)
        setShowSuccess(true)
        const baseScore = 10
        const hintPenalty = hintsUsed * 2
        const earnedScore = Math.max(1, baseScore - hintPenalty)
        setScore(score + earnedScore)
      } else {
        setIsCorrect(false)
      }
    }, 100)
  }

  const nextPuzzle = () => {
    if (currentPuzzle < puzzles.length - 1) {
      setCurrentPuzzle(currentPuzzle + 1)
      resetPuzzleState()
    } else {
      onComplete()
    }
  }

  const resetPuzzleState = () => {
    setUserAnswer("")
    setShowExplanation(false)
    setIsCorrect(null)
    setAttempts(0)
    setHintsUsed(0)
    setShowSuccess(false)
  }

  const handleHintUsed = (hintLevel: number) => {
    setHintsUsed(hintLevel)
  }

  useEffect(() => {
    resetPuzzleState()
  }, [levelId])

  if (!currentPuzzleData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Level {levelId}</CardTitle>
            <CardDescription>This level is coming soon!</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={onBack} className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Levels
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <SuccessAnimation show={showSuccess} onComplete={() => setShowSuccess(false)} />

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Levels
            </Button>

            <div className="flex items-center gap-4">
              <InstructionsModal levelId={levelId} puzzleType={currentPuzzleData.type} />
              <Badge variant="outline" className="text-sm">
                Level {levelId}
              </Badge>
              <Badge variant="secondary" className="text-sm">
                Score: {score}
              </Badge>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>Progress</span>
              <span>
                {currentPuzzle + 1} of {puzzles.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="bounce-in">
            <CardHeader className="text-center">
              <div className="text-4xl mb-4">
                {currentPuzzleData.type === "sequence" && "🔢"}
                {currentPuzzleData.type === "calculation" && "⚡"}
                {currentPuzzleData.type === "logic" && "🧩"}
                {currentPuzzleData.type === "geometry" && "📐"}
                {currentPuzzleData.type === "algebra" && "🎭"}
                {currentPuzzleData.type === "probability" && "🎲"}
                {currentPuzzleData.type === "theory" && "🔬"}
                {currentPuzzleData.type === "calculus" && "📊"}
                {currentPuzzleData.type === "brain" && "🧠"}
                {currentPuzzleData.type === "olympiad" && "🏆"}
              </div>
              <CardTitle className="text-xl">Puzzle {currentPuzzle + 1}</CardTitle>
              <CardDescription className="text-lg mt-2">{currentPuzzleData.question}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Interactive Puzzle or Regular Input */}
              {currentPuzzleData.interactive ? (
                <InteractivePuzzle
                  type={currentPuzzleData.type as "geometry" | "algebra" | "probability"}
                  data={currentPuzzleData.interactiveData}
                  onAnswer={handleInteractiveAnswer}
                  disabled={isCorrect === true}
                />
              ) : (
                <div className="space-y-4">
                  <Input
                    type="text"
                    placeholder="Enter your answer..."
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && !isCorrect && checkAnswer()}
                    disabled={isCorrect === true}
                    className="text-lg text-center"
                  />

                  <div className="flex gap-2 justify-center">
                    {isCorrect !== true && (
                      <Button onClick={checkAnswer} disabled={!userAnswer.trim()} className="flex-1 max-w-xs">
                        Check Answer
                      </Button>
                    )}

                    <Button
                      variant="outline"
                      onClick={resetPuzzleState}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset
                    </Button>
                  </div>
                </div>
              )}

              {/* Progressive Hint System */}
              <ProgressiveHintSystem
                hints={currentPuzzleData.hints || []}
                onHintUsed={handleHintUsed}
                disabled={isCorrect === true}
              />

              {/* Feedback */}
              {isCorrect !== null && (
                <div
                  className={`text-center p-4 rounded-lg ${
                    isCorrect
                      ? "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 success-burst"
                      : "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 error-shake"
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {isCorrect ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    <span className="font-semibold">{isCorrect ? "Excellent!" : "Not quite right"}</span>
                  </div>
                  {!isCorrect && attempts > 1 && (
                    <p className="text-sm">Keep trying! Consider using a hint if you're stuck.</p>
                  )}
                  {isCorrect && hintsUsed === 0 && attempts === 1 && (
                    <p className="text-sm">Perfect! You solved it without any hints!</p>
                  )}
                </div>
              )}

              {/* Explanation */}
              {showExplanation && (
                <div className="bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="w-4 h-4" />
                    <span className="font-semibold">Explanation:</span>
                  </div>
                  <p>{currentPuzzleData.explanation}</p>
                </div>
              )}

              {/* Next Button */}
              {isCorrect && (
                <div className="text-center">
                  <Button onClick={nextPuzzle} size="lg" className="pulse-glow">
                    {currentPuzzle < puzzles.length - 1 ? "Next Puzzle" : "Complete Level"}
                    <Trophy className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
