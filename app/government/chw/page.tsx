"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Activity, MapPin, Shield, Users, TrendingUp, Award } from "lucide-react"
import { BarChart, Bar, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const chwPerformanceData = [
  { name: "Mukamana Alice", families: 45, visits: 180, completion: 95, district: "Kigali" },
  { name: "Habimana Jean", families: 38, visits: 152, completion: 92, district: "Kigali" },
  { name: "Uwase Grace", families: 42, visits: 168, completion: 89, district: "Musanze" },
  { name: "Niyonzima Eric", families: 35, visits: 140, completion: 87, district: "Huye" },
  { name: "Iradukunda Sarah", families: 40, visits: 160, completion: 85, district: "Rubavu" },
  { name: "Kamanzi David", families: 48, visits: 192, completion: 93, district: "Kigali" },
  { name: "Nyirambogo Mary", families: 36, visits: 144, completion: 88, district: "Nyagatare" },
  { name: "Gatsinzi Paul", families: 41, visits: 164, completion: 90, district: "Muhanga" },
]

const districtPerformanceData = [
  { district: "Kigali", avgCompletion: 93.3, totalCHWs: 3 },
  { district: "Musanze", avgCompletion: 89, totalCHWs: 1 },
  { district: "Huye", avgCompletion: 87, totalCHWs: 1 },
  { district: "Rubavu", avgCompletion: 85, totalCHWs: 1 },
  { district: "Nyagatare", avgCompletion: 88, totalCHWs: 1 },
  { district: "Muhanga", avgCompletion: 90, totalCHWs: 1 },
]

export default function GovernmentCHW() {
  const totalCHWs = chwPerformanceData.length
  const avgCompletion = Math.round(chwPerformanceData.reduce((sum, c) => sum + c.completion, 0) / totalCHWs)
  const totalVisits = chwPerformanceData.reduce((sum, c) => sum + c.visits, 0)
  const totalFamilies = chwPerformanceData.reduce((sum, c) => sum + c.families, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary shadow-lg">
              <Heart className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <span className="text-2xl font-bold">e-Umurinzi</span>
              <p className="text-xs text-muted-foreground">CHW Performance Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <p className="text-sm font-medium">Ministry of Health</p>
              <p className="text-xs text-muted-foreground">Admin Portal</p>
            </div>
            <Button variant="outline" size="sm">
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-64 border-r border-border bg-card lg:block">
          <nav className="space-y-1 p-4">
            <Link
              href="/government/dashboard"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Activity className="h-5 w-5" />
              Analytics Dashboard
            </Link>
            <Link
              href="/government/coverage"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <MapPin className="h-5 w-5" />
              Regional Coverage
            </Link>
            <Link
              href="/government/insurance"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Shield className="h-5 w-5" />
              Insurance Management
            </Link>
            <Link
              href="/government/chw"
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
            >
              <Users className="h-5 w-5" />
              CHW Performance
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Community Health Worker Performance</h1>
              <p className="text-muted-foreground">Monitor and analyze CHW productivity and effectiveness</p>
            </div>

            {/* Key Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total CHWs</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{totalCHWs}</div>
                  <p className="mt-2 text-xs text-muted-foreground">Active community health workers</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg Completion Rate</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{avgCompletion}%</div>
                  <p className="mt-2 text-xs text-muted-foreground">Average vaccination completion</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Families</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                    <Award className="h-5 w-5 text-blue-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{totalFamilies}</div>
                  <p className="mt-2 text-xs text-muted-foreground">Families under supervision</p>
                </CardContent>
              </Card>

              <Card className="border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Visits</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                    <Activity className="h-5 w-5 text-orange-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{totalVisits}</div>
                  <p className="mt-2 text-xs text-muted-foreground">Total family visits this month</p>
                </CardContent>
              </Card>
            </div>

            {/* District Performance */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">District Performance Summary</CardTitle>
                <p className="text-sm text-muted-foreground">Average completion rates by district</p>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={districtPerformanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="district" />
                      <YAxis domain={[80, 100]} />
                      <Tooltip />
                      <Bar dataKey="avgCompletion" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Top Performing CHWs</CardTitle>
                <p className="text-sm text-muted-foreground">Ranked by completion rate and family visits</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {chwPerformanceData
                    .sort((a, b) => b.completion - a.completion)
                    .slice(0, 5)
                    .map((chw, index) => (
                      <div key={index} className="flex items-center justify-between rounded-lg border border-border/50 bg-gradient-to-r from-primary/5 to-transparent p-4 hover:border-primary/30 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold text-white ${
                            index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-600' : 'bg-primary'
                          }`}>
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                          </div>
                          <div>
                            <div className="font-semibold">{chw.name}</div>
                            <div className="text-sm text-muted-foreground">
                              <span className="font-medium">{chw.families}</span> families • <span className="font-medium">{chw.visits}</span> visits • {chw.district}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{chw.completion}%</div>
                          <div className="text-xs text-muted-foreground">Completion Rate</div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* All CHWs Table */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">All CHW Performance Data</CardTitle>
                <p className="text-sm text-muted-foreground">Complete list of all community health workers</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {chwPerformanceData.map((chw, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border border-border/50 p-4">
                      <div>
                        <div className="font-semibold">{chw.name}</div>
                        <div className="text-sm text-muted-foreground">{chw.district}</div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-right">
                          <div className="text-sm font-semibold">{chw.families}</div>
                          <div className="text-xs text-muted-foreground">Families</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold">{chw.visits}</div>
                          <div className="text-xs text-muted-foreground">Visits</div>
                        </div>
                        <div className="text-right">
                          <Badge className={chw.completion >= 90 ? "bg-success text-success-foreground" : chw.completion >= 85 ? "bg-yellow-500 text-white" : "bg-muted text-muted-foreground"}>
                            {chw.completion}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
