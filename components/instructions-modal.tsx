"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HelpCircle, BookOpen, Lightbulb, Target, Brain, Calculator } from "lucide-react"

interface InstructionsModalProps {
  levelId: number
  puzzleType: string
}

const levelInstructions = {
  1: {
    title: "Number Patterns & Sequences",
    description: "Learn to identify and continue mathematical patterns",
    concepts: [
      "Arithmetic sequences (adding the same number each time)",
      "Geometric sequences (multiplying by the same number each time)",
      "Fibonacci sequences (each number is the sum of the two before it)",
      "Perfect squares and other special sequences",
    ],
    tips: [
      "Look for the difference between consecutive numbers",
      "Check if numbers are being multiplied by a constant",
      "Consider if the sequence involves squares, cubes, or other powers",
      "Sometimes the pattern is in the differences between differences",
    ],
    examples: [
      "2, 4, 6, 8, ? → Adding 2 each time → Answer: 10",
      "1, 4, 9, 16, ? → Perfect squares (1², 2², 3², 4²) → Answer: 25",
      "2, 6, 18, 54, ? → Multiplying by 3 each time → Answer: 162",
    ],
  },
  2: {
    title: "Mental Math Mastery",
    description: "Develop quick calculation skills without a calculator",
    concepts: [
      "Order of operations (PEMDAS/BODMAS)",
      "Percentage calculations",
      "Quick multiplication tricks",
      "Estimation strategies",
    ],
    tips: [
      "Break down complex calculations into simpler parts",
      "Use the distributive property: 25 × 24 = 25 × (20 + 4) = 500 + 100",
      "For percentages: 15% = 10% + 5%, so find 10% first then add half",
      "Round numbers to make calculations easier, then adjust",
    ],
    examples: [
      "25² = (20 + 5)² = 400 + 200 + 25 = 625",
      "15% of 80 = 10% of 80 + 5% of 80 = 8 + 4 = 12",
      "144 ÷ 12 + 7 × 3 = 12 + 21 = 33 (multiplication/division first)",
    ],
  },
  3: {
    title: "Logic & Reasoning",
    description: "Apply logical thinking to solve complex problems",
    concepts: [
      "Logical deduction and inference",
      "Reading comprehension in math problems",
      "Pattern recognition in non-numerical sequences",
      "Critical thinking skills",
    ],
    tips: [
      "Read the problem carefully - every word matters",
      "Don't make assumptions beyond what's stated",
      "Use process of elimination",
      "Draw diagrams or make lists to organize information",
    ],
    examples: [
      "All roses are flowers + Some flowers are red ≠ Some roses are red",
      "'All but 9 die' means 9 survive, not 9 die",
      "Look for patterns in differences, not just the numbers themselves",
    ],
  },
  4: {
    title: "Geometry Fundamentals",
    description: "Master shapes, angles, and spatial reasoning",
    concepts: [
      "Triangle angle sum (always 180°)",
      "Circle area and circumference formulas",
      "Polygon interior angle formulas",
      "Basic geometric relationships",
    ],
    tips: [
      "Draw the shape if it's not provided",
      "Label known values clearly",
      "Remember: π ≈ 3.14159 for calculations",
      "Use the angle sum property for triangles",
    ],
    examples: [
      "Triangle with angles 70° and 50° → Third angle = 180° - 70° - 50° = 60°",
      "Circle area with radius 5 → A = πr² = π × 25 ≈ 78.54",
      "Interior angle 144° → Use formula (n-2)×180°/n = 144° → n = 10 sides",
    ],
  },
  5: {
    title: "Algebraic Thinking",
    description: "Solve equations and work with variables",
    concepts: ["Solving linear equations", "Function evaluation", "System of equations", "Algebraic manipulation"],
    tips: [
      "Do the same operation to both sides of an equation",
      "Substitute values carefully in functions",
      "For systems, try elimination or substitution",
      "Check your answer by substituting back",
    ],
    examples: [
      "3x + 5 = 26 → 3x = 21 → x = 7",
      "f(x) = 2x² - 3x + 1, f(4) = 2(16) - 3(4) + 1 = 21",
      "x + y = 10, x - y = 2 → Add equations: 2x = 12 → x = 6, y = 4",
    ],
  },
  6: {
    title: "Probability & Statistics",
    description: "Calculate odds and analyze random events",
    concepts: [
      "Basic probability formula: favorable/total outcomes",
      "Counting outcomes systematically",
      "Independent vs dependent events",
      "Combinations and permutations",
    ],
    tips: [
      "List all possible outcomes when in doubt",
      "For dice: 6 × 6 = 36 total outcomes",
      "Probability is always between 0 and 1 (or 0% and 100%)",
      "Use tree diagrams for complex scenarios",
    ],
    examples: [
      "Rolling sum of 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6/36 = 1/6",
      "Drawing blue from 3 red, 4 blue, 5 green = 4/12 = 1/3",
      "Exactly 2 heads in 3 flips: HHT, HTH, THH = 3/8",
    ],
  },
  7: {
    title: "Number Theory",
    description: "Explore properties of integers and prime numbers",
    concepts: [
      "Prime numbers and factorization",
      "Divisibility rules",
      "Greatest Common Divisor (GCD)",
      "Counting divisors formula",
    ],
    tips: [
      "Test divisibility by small primes: 2, 3, 5, 7, 11...",
      "Use prime factorization for GCD problems",
      "For divisor counting: if n = p₁^a₁ × p₂^a₂ × ..., then divisors = (a₁+1)(a₂+1)...",
      "Euclidean algorithm is efficient for GCD",
    ],
    examples: [
      "53 is prime (not divisible by 2, 3, 5, 7)",
      "60 = 2² × 3¹ × 5¹ → divisors = (2+1)(1+1)(1+1) = 12",
      "GCD(48,18): 48 = 2⁴×3, 18 = 2×3² → GCD = 2¹×3¹ = 6",
    ],
  },
  8: {
    title: "Calculus Concepts",
    description: "Introduction to limits, derivatives, and rates of change",
    concepts: [
      "Limits and continuity",
      "Basic differentiation rules",
      "Critical points and optimization",
      "Algebraic manipulation before limits",
    ],
    tips: [
      "Factor and simplify before taking limits",
      "Power rule: d/dx(xⁿ) = nxⁿ⁻¹",
      "Critical points occur where f'(x) = 0",
      "Always simplify algebraically first",
    ],
    examples: [
      "lim(x→2) (x²-4)/(x-2) = lim(x→2) (x+2) = 4",
      "d/dx(3x² + 2x - 1) = 6x + 2",
      "f'(x) = 3x² - 6x = 3x(x-2) = 0 → x = 0 or x = 2",
    ],
  },
  9: {
    title: "Brain Teasers",
    description: "Multi-step reasoning and creative problem solving",
    concepts: [
      "Spatial reasoning and visualization",
      "Logical deduction chains",
      "Pattern recognition in complex sequences",
      "Real-world problem modeling",
    ],
    tips: [
      "Break complex problems into smaller steps",
      "Draw diagrams or use physical objects",
      "Consider multiple approaches",
      "Check your logic at each step",
    ],
    examples: [
      "Clock angles: minute hand moves 6°/min, hour hand moves 0.5°/min",
      "Balance scale: divide into groups, use process of elimination",
      "Sequence differences: look at first, second, or higher order differences",
    ],
  },
  10: {
    title: "Math Olympiad",
    description: "Competition-level mathematics and proof techniques",
    concepts: [
      "Proof by contradiction",
      "Diophantine equations",
      "Combinatorics and counting",
      "Advanced number theory",
    ],
    tips: [
      "For proofs, assume the opposite and find a contradiction",
      "Use modular arithmetic for divisibility",
      "Permutations with repetition: n!/(n₁!×n₂!×...)",
      "Look for patterns in small cases first",
    ],
    examples: [
      "√2 irrational: assume √2 = p/q, derive contradiction",
      "Diophantine: set equal to perfect square, analyze factors",
      "MATHEMATICS: 11!/(2!×2!×2!) arrangements",
    ],
  },
}

export default function InstructionsModal({ levelId, puzzleType }: InstructionsModalProps) {
  const [open, setOpen] = useState(false)
  const instructions = levelInstructions[levelId as keyof typeof levelInstructions]

  if (!instructions) return null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
          <HelpCircle className="w-4 h-4" />
          Instructions
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Level {levelId}: {instructions.title}
          </DialogTitle>
          <DialogDescription>{instructions.description}</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="concepts" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="concepts">Concepts</TabsTrigger>
            <TabsTrigger value="tips">Tips</TabsTrigger>
            <TabsTrigger value="examples">Examples</TabsTrigger>
            <TabsTrigger value="strategy">Strategy</TabsTrigger>
          </TabsList>

          <TabsContent value="concepts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Key Concepts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {instructions.concepts.map((concept, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Badge variant="outline" className="mt-0.5 text-xs">
                        {index + 1}
                      </Badge>
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tips" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Problem-Solving Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {instructions.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Target className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="examples" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Worked Examples
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {instructions.examples.map((example, index) => (
                    <div key={index} className="p-3 bg-muted/50 rounded-lg">
                      <code className="text-sm font-mono">{example}</code>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="strategy" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>General Strategy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-green-600 dark:text-green-400">Do:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Read the problem carefully</li>
                      <li>• Write down what you know</li>
                      <li>• Look for patterns</li>
                      <li>• Check your work</li>
                      <li>• Use hints when stuck</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-red-600 dark:text-red-400">Avoid:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Rushing to an answer</li>
                      <li>• Making assumptions</li>
                      <li>• Ignoring units or context</li>
                      <li>• Giving up too quickly</li>
                      <li>• Skipping verification</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>Remember:</strong> Each puzzle builds on previous concepts. If you're struggling, review
                    earlier levels or use the hint system to guide your thinking.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end">
          <Button onClick={() => setOpen(false)}>Got it!</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
