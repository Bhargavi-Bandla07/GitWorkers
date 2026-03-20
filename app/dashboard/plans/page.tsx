'use client'

import { Check, IndianRupee, Shield, Crown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

const plans = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: 20,
    icon: Shield,
    description: 'Essential coverage for everyday gig work',
    features: [
      'Weather disruption coverage',
      'Up to ₹500/week income protection',
      'AI risk monitoring',
      'Automatic claim processing',
      '24-hour payout guarantee',
    ],
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: 40,
    icon: Crown,
    description: 'Comprehensive protection for serious riders',
    features: [
      'All Basic Plan features',
      'Up to ₹1,000/week income protection',
      'Priority AI risk monitoring',
      'Instant claim processing',
      '6-hour express payout',
      'Health & accident coverage',
      'Dedicated support line',
    ],
    popular: true,
  },
]

export default function PlansPage() {
  const { currentPlan, setCurrentPlan, addNotification } = useApp()

  const handleSelectPlan = (planId: 'basic' | 'premium') => {
    if (planId === currentPlan) return
    setCurrentPlan(planId)
    addNotification({
      title: 'Plan Changed',
      message: `You have switched to the ${planId === 'basic' ? 'Basic' : 'Premium'} Plan`,
      time: 'Just now',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Insurance Plans</h1>
        <p className="text-muted-foreground">
          Choose the coverage that fits your needs
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:max-w-4xl">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isSelected = currentPlan === plan.id

          return (
            <Card
              key={plan.id}
              className={cn(
                'relative transition-all hover:shadow-lg',
                isSelected && 'border-primary ring-2 ring-primary/20',
                plan.popular && 'border-primary'
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-4 pt-6">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-xl',
                      plan.popular ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  {isSelected && (
                    <Badge variant="outline" className="border-success text-success">
                      Current Plan
                    </Badge>
                  )}
                </div>
                <CardTitle className="mt-4 text-xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Price */}
                <div className="flex items-baseline gap-1">
                  <IndianRupee className="h-6 w-6" />
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">/week</span>
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10">
                        <Check className="h-3 w-3 text-success" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <Button
                  onClick={() => handleSelectPlan(plan.id as 'basic' | 'premium')}
                  variant={isSelected ? 'outline' : 'default'}
                  className={cn(
                    'w-full',
                    plan.popular && !isSelected && 'bg-primary hover:bg-primary/90'
                  )}
                  disabled={isSelected}
                >
                  {isSelected ? 'Current Plan' : `Select ${plan.name}`}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Additional Info */}
      <Card className="lg:max-w-4xl">
        <CardHeader>
          <CardTitle>Plan Benefits</CardTitle>
          <CardDescription>
            All plans include these core benefits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Instant Activation', desc: 'Coverage starts immediately' },
              { title: 'No Hidden Fees', desc: 'Transparent pricing always' },
              { title: 'Cancel Anytime', desc: 'No long-term commitments' },
              { title: 'AI-Powered', desc: 'Smart risk assessment' },
              { title: 'Auto Claims', desc: 'No paperwork needed' },
              { title: '24/7 Monitoring', desc: 'Real-time weather tracking' },
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 text-success" />
                <div>
                  <p className="font-medium">{benefit.title}</p>
                  <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
