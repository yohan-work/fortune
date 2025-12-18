'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface LotteryBallProps {
    number: number | null
    isRolling: boolean
    className?: string
}

export function LotteryBall({ number, isRolling, className }: LotteryBallProps) {
    return (
        <div className={cn("relative flex items-center justify-center p-10", className)}>
            <motion.div
                className="w-48 h-48 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-[0_10px_40px_-10px_rgba(49,130,246,0.5)] border-4 border-white ring-4 ring-primary/10 relative overflow-hidden"
                animate={isRolling ? {
                    rotate: [0, 15, -15, 10, -10, 0],
                    y: [0, -30, 0, -15, 0],
                    scale: [1, 1.05, 0.95, 1.05, 1]
                } : {
                    rotate: 0,
                    y: 0,
                    scale: 1
                }}
                transition={isRolling ? {
                    duration: 0.8,
                    repeat: Infinity,
                    ease: "easeInOut"
                } : {
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                }}
            >
                {/* Shine effect */}
                <div className="absolute top-4 left-8 w-12 h-6 bg-white/20 rounded-full -rotate-12 blur-sm" />

                <span className="text-7xl font-bold tracking-tighter font-sans">
                    {number !== null ? number : "?"}
                </span>
            </motion.div>
        </div>
    )
}
