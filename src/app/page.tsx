'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LotteryBall } from '@/components/LotteryBall'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { fortunes, CATEGORIES, FortuneCategory } from '@/lib/fortunes'
import { cn } from '@/lib/utils'

export default function Home() {
  const [inputNumber, setInputNumber] = useState('')
  const [displayNumber, setDisplayNumber] = useState<number | null>(null)
  const [isRolling, setIsRolling] = useState(false)
  const [fortune, setFortune] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<FortuneCategory>('developer')

  const handleRoll = () => {
    const num = parseInt(inputNumber)
    if (isNaN(num) || num < 1 || num > 50) {
      alert('1에서 50 사이의 숫자를 입력해주세요.')
      return
    }

    setIsRolling(true)
    setFortune(null)
    setDisplayNumber(num)

    // Simulation of rolling time
    setTimeout(() => {
      setIsRolling(false)
      const categoryFortunes = fortunes[selectedCategory]
      const randomFortune = categoryFortunes[Math.floor(Math.random() * categoryFortunes.length)]
      setFortune(randomFortune)
    }, 2000)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 transition-colors duration-500">
      <div className="max-w-md w-full flex flex-col items-center gap-8">

        {/* Header */}
        <div className="text-center space-y-2">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-foreground"
          >
            포춘GPT 🥠
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground"
          >
            직군을 선택하고 오늘의 운세를 확인하세요
          </motion.p>
        </div>

        {/* Category Selection */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 w-full"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id)
                setFortune(null) // Reset result when changing category
              }}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                selectedCategory === cat.id
                  ? "bg-primary text-white border-primary shadow-md scale-105"
                  : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
              )}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Ball Animation */}
        <div className="py-4">
          <LotteryBall
            number={displayNumber}
            isRolling={isRolling}
          />
        </div>

        {/* Input & Controls */}
        <motion.div
          className="w-full flex gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Input
            type="number"
            placeholder="1-50 숫자 입력"
            value={inputNumber}
            onChange={(e) => setInputNumber(e.target.value)}
            min={1}
            max={50}
            className="text-lg h-14 bg-white shadow-sm border-2 focus-visible:ring-primary"
            disabled={isRolling}
            onKeyDown={(e) => e.key === 'Enter' && handleRoll()}
          />
          <Button
            onClick={handleRoll}
            disabled={isRolling || !inputNumber}
            className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
          >
            {isRolling ? '...' : '확인'}
          </Button>
        </motion.div>

        {/* Result Display */}
        <AnimatePresence mode="wait">
          {fortune && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full"
            >
              <Card className="border-2 border-primary/10 shadow-xl bg-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
                <CardContent className="p-8 text-center space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-2">
                    {CATEGORIES.find(c => c.id === selectedCategory)?.label} 모드
                  </span>
                  <p className="text-2xl font-bold text-foreground leading-relaxed break-keep">
                    "{fortune}"
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    행운이 함께하기를 바랍니다!
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
