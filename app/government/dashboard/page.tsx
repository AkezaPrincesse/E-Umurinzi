"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Users, Shield, TrendingUp, MapPin, Activity, ArrowUpRight, ArrowDownRight, Zap, AlertCircle, LogOut } from "lucide-react"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { useRouter } from "next/navigation"

const vaccinationCoverageData = [
  { district: "Kigali", coverage: 92 },
  { district: "Musanze", coverage: 88 },
  { district: "Huye", coverage: 85 },
  { district: "Rubavu", coverage: 79 },
  { district: "Nyagatare", coverage: 82 },
]

const monthlyTrendsData = [
  { month: "May", vaccinations: 4200, registered: 3800 },
  { month: "Jun", vaccinations: 4500, registered: 4100 },
  { month: "Jul", vaccinations: 4800, registered: 4300 },
  { month: "Aug", vaccinations: 5100, registered: 4600 },
  { month: "Sep", vaccinations: 5400, registered: 4900 },
  { month: "Oct", vaccinations: 5700, registered: 5200 },
]

const chwPerformanceData = [
  { name: "Mukamana Alice", families: 45, visits: 180, completion: 95 },
  { name: "Habimana Jean", families: 38, visits: 152, completion: 92 },
  { name: "Uwase Grace", families: 42, visits: 168, completion: 89 },
  { name: "Niyonzima Eric", families: 35, visits: 140, completion: 87 },
  { name: "Iradukunda Sarah", families: 40, visits: 160, completion: 85 },
]

export default function GovernmentDashboard() {
  const router = useRouter()
  
  const handleLogout = () => {
    router.push("/signin")
  }
  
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
              <p className="text-xs text-muted-foreground">National Health Analytics Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <p className="text-sm font-medium">Ministry of Health</p>
              <p className="text-xs text-muted-foreground">Admin Portal</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
              <LogOut className="h-5 w-5" />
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
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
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
              <h1 className="text-3xl font-bold">National Health Analytics</h1>
              <p className="text-muted-foreground">Real-time insights into Rwanda's health system performance</p>
            </div>

            {/* Key Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Citizens</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">12.8M</div>
                  <p className="mt-2 flex items-center gap-1 text-xs">
                    <ArrowUpRight className="h-3 w-3 text-primary" />
                    <span className="text-primary font-semibold">+2.3%</span>
                    <span className="text-muted-foreground">from last year</span>
                  </p>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Vaccination Coverage</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                    <Activity className="h-5 w-5 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">87.2%</div>
                  <p className="mt-2 flex items-center gap-1 text-xs">
                    <ArrowUpRight className="h-3 w-3 text-green-600" />
                    <span className="font-semibold text-green-600">+5.1%</span>
                    <span className="text-muted-foreground">from last quarter</span>
                  </p>
                </CardContent>
              </Card>

              <Card className="border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Uninsured Citizens</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">1.4M</div>
                  <p className="mt-2 flex items-center gap-1 text-xs">
                    <ArrowDownRight className="h-3 w-3 text-green-600" />
                    <span className="font-semibold text-green-600">-8.2%</span>
                    <span className="text-muted-foreground">from last quarter</span>
                  </p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active CHWs</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                    <Zap className="h-5 w-5 text-blue-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">45,230</div>
                  <p className="mt-2 flex items-center gap-1 text-xs">
                    <ArrowUpRight className="h-3 w-3 text-blue-600" />
                    <span className="font-semibold text-blue-600">+12.5%</span>
                    <span className="text-muted-foreground">from last year</span>
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Vaccination Coverage by District */}
              <Card className="shadow-md border-primary/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Vaccination Coverage by District</CardTitle>
                  <p className="text-sm text-muted-foreground">Percentage of children fully vaccinated</p>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={vaccinationCoverageData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="district" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="coverage" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Monthly Trends */}
              <Card className="shadow-md border-primary/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Monthly Trends</CardTitle>
                  <p className="text-sm text-muted-foreground">Vaccinations vs new registrations</p>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={monthlyTrendsData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="vaccinations"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          dot={{ fill: "hsl(var(--primary))", r: 4 }}
                        />
                        <Line type="monotone" dataKey="registered" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ fill: "hsl(var(--chart-2))", r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* CHW Performance Table */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Top Performing Community Health Workers</CardTitle>
                <p className="text-sm text-muted-foreground">Based on family visits and vaccination completion rates</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {chwPerformanceData.map((chw, index) => (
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
                            <span className="font-medium">{chw.families}</span> families • <span className="font-medium">{chw.visits}</span> visits this month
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
          </div>
        </main>
      </div>
    </div>
  )
}
