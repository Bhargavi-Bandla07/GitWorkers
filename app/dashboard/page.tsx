'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Shield,
  IndianRupee,
  TrendingUp,
  CheckCircle2,
  CloudRain,
  Thermometer,
  Wind,
  ArrowRight,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useApp } from '@/lib/app-context'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const riskTrendData = [
  { day: 'Mon', risk: 25 },
  { day: 'Tue', risk: 35 },
  { day: 'Wed', risk: 20 },
  { day: 'Thu', risk: 45 },
  { day: 'Fri', risk: 30 },
  { day: 'Sat', risk: 55 },
  { day: 'Sun', risk: 40 },
]

const disruptionTypes = [
  { type: 'Heavy Rain', icon: CloudRain, amount: 300 },
  { type: 'Heat Wave', icon: Thermometer, amount: 250 },
  { type: 'High Pollution', icon: Wind, amount: 200 },
]

export default function DashboardPage() {
  const { currentPlan, earningsProtected, riskScore, triggerDisruption } = useApp()
  const [selectedDisruption, setSelectedDisruption] = useState(0)

  const handleSimulateDisruption = () => {
    const disruption = disruptionTypes[selectedDisruption]
    triggerDisruption(disruption.type, disruption.amount)
  }

  const getRiskColor = (score: string) => {
    switch (score) {
      case 'Low':
        return 'text-success'
      case 'Medium':
        return 'text-warning'
      case 'High':
        return 'text-destructive'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Active Plan */}
        <Card className="relative overflow-hidden">
          <CardHeader className="pb-2">
            <CardDescription>Active Plan</CardDescription>
            <CardTitle className="text-2xl">
              {currentPlan === 'basic' ? 'Basic' : 'Premium'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-lg font-semibold text-primary">
              <IndianRupee className="h-4 w-4" />
              {currentPlan === 'basic' ? '20' : '40'}
              <span className="text-sm font-normal text-muted-foreground">/week</span>
            </div>
            <div className="absolute right-4 top-4 rounded-full bg-primary/10 p-2">
              <Shield className="h-5 w-5 text-primary" />
            </div>
          </CardContent>
        </Card>

        {/* Earnings Protected */}
        <Card className="relative overflow-hidden">
          <CardHeader className="pb-2">
            <CardDescription>Earnings Protected</CardDescription>
            <CardTitle className="flex items-center gap-1 text-2xl">
              <IndianRupee className="h-5 w-5" />
              {earningsProtected.toLocaleString('en-IN')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Total claims paid</p>
            <div className="absolute right-4 top-4 rounded-full bg-success/10 p-2">
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
          </CardContent>
        </Card>

        {/* Risk Score */}
        <Card className="relative overflow-hidden">
          <CardHeader className="pb-2">
            <CardDescription>Risk Score</CardDescription>
            <CardTitle className={`text-2xl ${getRiskColor(riskScore)}`}>
              {riskScore}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">AI-predicted risk level</p>
            <div className="absolute right-4 top-4 rounded-full bg-primary/10 p-2">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
          </CardContent>
        </Card>

        {/* Weekly Coverage Status */}
        <Card className="relative overflow-hidden">
          <CardHeader className="pb-2">
            <CardDescription>Coverage Status</CardDescription>
            <CardTitle className="flex items-center gap-2 text-2xl text-success">
              <CheckCircle2 className="h-5 w-5" />
              Active
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Renews in 5 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Actions Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly Risk Trend Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Risk Trend</CardTitle>
            <CardDescription>AI-predicted risk levels over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={riskTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="risk"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: 'hsl(var(--primary))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Actions Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your coverage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full justify-between" variant="outline">
              <Link href="/dashboard/plans">
                Change Plan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            {/* Simulate Disruption */}
            <div className="space-y-3">
              <p className="text-sm font-medium">Simulate Disruption</p>
              <div className="grid grid-cols-3 gap-2">
                {disruptionTypes.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.type}
                      onClick={() => setSelectedDisruption(index)}
                      className={`flex flex-col items-center gap-1 rounded-lg border p-3 text-xs transition-colors ${
                        selectedDisruption === index
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-center leading-tight">{item.type}</span>
                    </button>
                  )
                })}
              </div>
              <Button onClick={handleSimulateDisruption} className="w-full">
                Simulate Disruption
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest insurance events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { event: 'Coverage Renewed', date: 'Mar 15, 2024', status: 'success' },
              { event: 'Claim Processed', date: 'Mar 10, 2024', status: 'success' },
              { event: 'Risk Score Updated', date: 'Mar 8, 2024', status: 'info' },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      item.status === 'success' ? 'bg-success' : 'bg-primary'
                    }`}
                  />
                  <span className="font-medium">{item.event}</span>
                </div>
                <span className="text-sm text-muted-foreground">{item.date}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
