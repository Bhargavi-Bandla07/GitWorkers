'use client'

import { CloudRain, IndianRupee, CheckCircle2, Clock, XCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'

const eventIcons: Record<string, typeof CloudRain> = {
  Rain: CloudRain,
  'Heavy Rain': CloudRain,
  'Heat Wave': CloudRain,
  Pollution: CloudRain,
  'High Pollution': CloudRain,
}

export default function ClaimsPage() {
  const { claims, triggerDisruption, earningsProtected } = useApp()

  const totalClaims = claims.length
  const approvedClaims = claims.filter((c) => c.status === 'Approved').length
  const totalPaid = claims.reduce((sum, c) => sum + c.amount, 0)

  const handleTriggerRainEvent = () => {
    triggerDisruption('Heavy Rain', 300)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return (
          <Badge className="bg-success/10 text-success hover:bg-success/10">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Approved
          </Badge>
        )
      case 'Pending':
        return (
          <Badge className="bg-warning/10 text-warning hover:bg-warning/10">
            <Clock className="mr-1 h-3 w-3" />
            Pending
          </Badge>
        )
      case 'Rejected':
        return (
          <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/10">
            <XCircle className="mr-1 h-3 w-3" />
            Rejected
          </Badge>
        )
      default:
        return <Badge>{status}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Claims</h1>
          <p className="text-muted-foreground">
            View and manage your insurance claims
          </p>
        </div>
        <Button onClick={handleTriggerRainEvent}>
          <CloudRain className="mr-2 h-4 w-4" />
          Trigger Rain Event
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Claims</CardDescription>
            <CardTitle className="text-3xl">{totalClaims}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">All time claims</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Approved Claims</CardDescription>
            <CardTitle className="text-3xl text-success">{approvedClaims}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {((approvedClaims / totalClaims) * 100).toFixed(0)}% approval rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Paid Out</CardDescription>
            <CardTitle className="flex items-center gap-1 text-3xl">
              <IndianRupee className="h-6 w-6" />
              {totalPaid.toLocaleString('en-IN')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Protected earnings</p>
          </CardContent>
        </Card>
      </div>

      {/* Claims Table */}
      <Card>
        <CardHeader>
          <CardTitle>Claims History</CardTitle>
          <CardDescription>All your past and current claims</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Event Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount Paid</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {claims.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground">
                    No claims yet. Your claims will appear here when triggered.
                  </TableCell>
                </TableRow>
              ) : (
                claims.map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell className="font-medium">
                      {formatDate(claim.date)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CloudRain className="h-4 w-4 text-primary" />
                        {claim.eventType}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(claim.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1 font-medium text-success">
                        <IndianRupee className="h-4 w-4" />
                        {claim.amount}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* How Claims Work */}
      <Card>
        <CardHeader>
          <CardTitle>How AI Claims Work</CardTitle>
          <CardDescription>Automatic, hassle-free claim processing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: '1',
                title: 'AI Detects Event',
                desc: 'Our AI monitors weather conditions in real-time across your delivery zones.',
              },
              {
                step: '2',
                title: 'Auto Verification',
                desc: 'Claims are automatically verified using satellite and sensor data.',
              },
              {
                step: '3',
                title: 'Instant Payout',
                desc: 'Approved claims are paid directly to your account within hours.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
