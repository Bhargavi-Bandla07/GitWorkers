'use client'

import { IndianRupee, TrendingUp, CloudRain, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useApp } from '@/lib/app-context'

const riskPayoutData = [
  { month: 'Jan', risk: 30, payout: 200 },
  { month: 'Feb', risk: 45, payout: 350 },
  { month: 'Mar', risk: 25, payout: 150 },
  { month: 'Apr', risk: 60, payout: 450 },
  { month: 'May', risk: 35, payout: 250 },
  { month: 'Jun', risk: 50, payout: 400 },
]

const weeklyDisruptionsData = [
  { week: 'W1', rain: 2, heat: 1, pollution: 0 },
  { week: 'W2', rain: 3, heat: 2, pollution: 1 },
  { week: 'W3', rain: 1, heat: 3, pollution: 2 },
  { week: 'W4', rain: 4, heat: 1, pollution: 1 },
]

const earningsProtectedData = [
  { month: 'Jan', protected: 1500, potential: 2000 },
  { month: 'Feb', protected: 2200, potential: 2500 },
  { month: 'Mar', protected: 1800, potential: 2200 },
  { month: 'Apr', protected: 3000, potential: 3500 },
  { month: 'May', protected: 2500, potential: 3000 },
  { month: 'Jun', protected: 2800, potential: 3200 },
]

const eventDistributionData = [
  { name: 'Rain', value: 45, color: 'hsl(var(--chart-1))' },
  { name: 'Heat Wave', value: 30, color: 'hsl(var(--chart-2))' },
  { name: 'Pollution', value: 25, color: 'hsl(var(--chart-3))' },
]

export default function AnalyticsPage() {
  const { earningsProtected, claims } = useApp()

  const totalPayouts = claims.reduce((sum, c) => sum + c.amount, 0)
  const avgPayout = claims.length > 0 ? Math.round(totalPayouts / claims.length) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">
          Insights and trends from your insurance coverage
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Protected</CardDescription>
            <CardTitle className="flex items-center gap-1 text-2xl">
              <IndianRupee className="h-5 w-5" />
              {earningsProtected.toLocaleString('en-IN')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-success">
              <TrendingUp className="h-4 w-4" />
              +12% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Claims</CardDescription>
            <CardTitle className="text-2xl">{claims.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <CloudRain className="h-4 w-4" />
              All time
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg Payout</CardDescription>
            <CardTitle className="flex items-center gap-1 text-2xl">
              <IndianRupee className="h-5 w-5" />
              {avgPayout}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              Per claim
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Coverage Efficiency</CardDescription>
            <CardTitle className="text-2xl text-success">94%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" />
              AI-optimized
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Risk vs Payout */}
        <Card>
          <CardHeader>
            <CardTitle>Risk vs Payout Trend</CardTitle>
            <CardDescription>Monthly correlation between risk levels and payouts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={riskPayoutData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis yAxisId="left" className="text-xs" />
                  <YAxis yAxisId="right" orientation="right" className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="risk"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    name="Risk Score"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="payout"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    name="Payout (₹)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Disruptions */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Disruptions</CardTitle>
            <CardDescription>Breakdown of disruption events by type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyDisruptionsData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="week" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="rain" fill="hsl(var(--chart-1))" name="Rain" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="heat" fill="hsl(var(--chart-2))" name="Heat" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pollution" fill="hsl(var(--chart-3))" name="Pollution" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Earnings Protected */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Earnings Protected Over Time</CardTitle>
            <CardDescription>Protected vs potential earnings loss</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsProtectedData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`₹${value}`, '']}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="potential"
                    stroke="hsl(var(--chart-3))"
                    fill="hsl(var(--chart-3))"
                    fillOpacity={0.2}
                    name="Potential Loss"
                  />
                  <Area
                    type="monotone"
                    dataKey="protected"
                    stroke="hsl(var(--chart-2))"
                    fill="hsl(var(--chart-2))"
                    fillOpacity={0.4}
                    name="Protected"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Event Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Event Distribution</CardTitle>
            <CardDescription>Claims by event type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={eventDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {eventDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value}%`, '']}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle>AI Insights</CardTitle>
          <CardDescription>Machine learning predictions and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Predicted Risk Next Week',
                value: 'Medium',
                desc: 'Based on weather forecasts for your area',
                color: 'text-warning',
              },
              {
                title: 'Optimal Coverage',
                value: 'Premium Plan',
                desc: 'Recommended based on your activity patterns',
                color: 'text-primary',
              },
              {
                title: 'Potential Savings',
                value: '₹450/month',
                desc: 'With dynamic pricing optimization',
                color: 'text-success',
              },
            ].map((insight, index) => (
              <div key={index} className="rounded-lg border border-border p-4">
                <p className="text-sm text-muted-foreground">{insight.title}</p>
                <p className={`mt-1 text-xl font-bold ${insight.color}`}>{insight.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{insight.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
