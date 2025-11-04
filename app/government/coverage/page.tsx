"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Activity, MapPin, Shield, Users, TrendingUp } from "lucide-react"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const districtCoverageData = [
  { district: "Kigali", coverage: 92, target: 95 },
  { district: "Musanze", coverage: 88, target: 90 },
  { district: "Huye", coverage: 85, target: 90 },
  { district: "Rubavu", coverage: 79, target: 85 },
  { district: "Nyagatare", coverage: 82, target: 88 },
  { district: "Muhanga", coverage: 86, target: 90 },
  { district: "Gitarama", coverage: 84, target: 88 },
]

const trendData = [
  { month: "Jan", coverage: 75 },
  { month: "Feb", coverage: 77 },
  { month: "Mar", coverage: 79 },
  { month: "Apr", coverage: 81 },
  { month: "May", coverage: 83 },
  { month: "Jun", coverage: 85 },
  { month: "Jul", coverage: 86 },
  { month: "Aug", coverage: 87 },
  { month: "Sep", coverage: 88 },
  { month: "Oct", coverage: 87.2 },
]

export default function GovernmentCoverage() {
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
              <p className="text-xs text-muted-foreground">Regional Coverage Analysis</p>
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
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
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
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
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
              <h1 className="text-3xl font-bold">Regional Vaccination Coverage</h1>
              <p className="text-muted-foreground">District-by-district analysis and coverage trends</p>
            </div>

            {/* Key Stats */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">National Average</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">87.2%</div>
                  <p className="mt-2 text-xs text-muted-foreground">Current vaccination coverage</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Best Performing</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                    <MapPin className="h-5 w-5 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">Kigali</div>
                  <p className="mt-2 text-xs text-muted-foreground">92% coverage rate</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Needs Support</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                    <Activity className="h-5 w-5 text-blue-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">Rubavu</div>
                  <p className="mt-2 text-xs text-muted-foreground">79% coverage rate</p>
                </CardContent>
              </Card>
            </div>

            {/* Coverage Trend */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">National Coverage Trend</CardTitle>
                <p className="text-sm text-muted-foreground">Vaccination coverage over time</p>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[70, 95]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="coverage" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* District Comparison */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">District Coverage vs Target</CardTitle>
                <p className="text-sm text-muted-foreground">Current coverage compared to targets</p>
              </CardHeader>
              <CardContent>
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={districtCoverageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="district" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="coverage" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="target" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* District Details Table */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">District Details</CardTitle>
                <p className="text-sm text-muted-foreground">Detailed coverage information by district</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {districtCoverageData.map((district, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border border-border/50 bg-gradient-to-r from-primary/5 to-transparent p-4">
                      <div>
                        <div className="font-semibold">{district.district}</div>
                        <div className="text-sm text-muted-foreground">Target: {district.target}%</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{district.coverage}%</div>
                        <div className={`text-xs font-semibold ${district.coverage >= district.target ? "text-green-600" : "text-orange-600"}`}>
                          {district.coverage >= district.target ? "✓ On Target" : `↓ ${district.target - district.coverage}% behind`}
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
