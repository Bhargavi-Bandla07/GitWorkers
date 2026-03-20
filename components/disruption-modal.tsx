'use client'

import { useEffect, useState } from 'react'
import { CloudRain, CheckCircle2, IndianRupee } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

export function DisruptionModal() {
  const { showDisruptionModal, setShowDisruptionModal, disruptionData } = useApp()
  const [animationStep, setAnimationStep] = useState(0)

  useEffect(() => {
    if (showDisruptionModal) {
      setAnimationStep(0)
      const timer1 = setTimeout(() => setAnimationStep(1), 500)
      const timer2 = setTimeout(() => setAnimationStep(2), 1500)
      const timer3 = setTimeout(() => setAnimationStep(3), 2500)

      return () => {
        clearTimeout(timer1)
        clearTimeout(timer2)
        clearTimeout(timer3)
      }
    }
  }, [showDisruptionModal])

  if (!disruptionData) return null

  return (
    <Dialog open={showDisruptionModal} onOpenChange={setShowDisruptionModal}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CloudRain
              className={cn(
                'h-10 w-10 text-primary transition-transform duration-500',
                animationStep >= 1 && 'scale-110'
              )}
            />
          </div>
          <DialogTitle className="text-xl">Disruption Detected</DialogTitle>
          <DialogDescription className="text-base">
            {disruptionData.type} detected in your area
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Step 1: Detection */}
          <div
            className={cn(
              'flex items-center gap-3 rounded-lg border p-4 transition-all duration-500',
              animationStep >= 1
                ? 'border-primary/50 bg-primary/5'
                : 'border-border opacity-50'
            )}
          >
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-500',
                animationStep >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'
              )}
            >
              {animationStep >= 1 ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <span className="text-sm font-medium">1</span>
              )}
            </div>
            <div>
              <p className="font-medium">Weather Event Detected</p>
              <p className="text-sm text-muted-foreground">AI monitoring active</p>
            </div>
          </div>

          {/* Step 2: Income Loss */}
          <div
            className={cn(
              'flex items-center gap-3 rounded-lg border p-4 transition-all duration-500',
              animationStep >= 2
                ? 'border-warning/50 bg-warning/5'
                : 'border-border opacity-50'
            )}
          >
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-500',
                animationStep >= 2 ? 'bg-warning text-warning-foreground' : 'bg-muted'
              )}
            >
              {animationStep >= 2 ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <span className="text-sm font-medium">2</span>
              )}
            </div>
            <div>
              <p className="font-medium">Income Loss Identified</p>
              <p className="text-sm text-muted-foreground">Claim automatically triggered</p>
            </div>
          </div>

          {/* Step 3: Payment */}
          <div
            className={cn(
              'flex items-center gap-3 rounded-lg border p-4 transition-all duration-500',
              animationStep >= 3
                ? 'border-success/50 bg-success/10'
                : 'border-border opacity-50'
            )}
          >
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-500',
                animationStep >= 3 ? 'bg-success text-success-foreground' : 'bg-muted'
              )}
            >
              {animationStep >= 3 ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <span className="text-sm font-medium">3</span>
              )}
            </div>
            <div>
              <p className="font-medium">Payment Credited</p>
              <p className="text-sm text-muted-foreground">
                Funds transferred to your account
              </p>
            </div>
          </div>

          {/* Amount Display */}
          {animationStep >= 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 mt-6 rounded-xl bg-success/10 p-6 text-center duration-500">
              <div className="flex items-center justify-center gap-1 text-3xl font-bold text-success">
                <IndianRupee className="h-7 w-7" />
                {disruptionData.amount}
              </div>
              <p className="mt-2 text-sm text-success">Credited Successfully</p>
            </div>
          )}
        </div>

        <Button
          onClick={() => setShowDisruptionModal(false)}
          className="w-full"
          disabled={animationStep < 3}
        >
          {animationStep < 3 ? 'Processing...' : 'Done'}
        </Button>
      </DialogContent>
    </Dialog>
  )
}
