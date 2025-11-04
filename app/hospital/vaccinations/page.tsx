"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Activity, Users, CheckCircle, ArrowLeft, Calendar, AlertCircle } from "lucide-react"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const vaccinationData = [
  { vaccine: "BCG", administered: 450, target: 500, coverage: 90 },
  { vaccine: "Polio 1", administered: 445, target: 500, coverage: 89 },
  { vaccine: "DTP 1", administered: 440, target: 500, coverage: 88 },
  { vaccine: "Polio 2", administered: 430, target: 500, coverage: 86 },
  { vaccine: "DTP 2", administered: 425, target: 500, coverage: 85 },
  { vaccine: "Polio 3", administered: 410, target: 500, coverage: 82 },
  { vaccine: "DTP 3", administered: 380, target: 500, coverage: 76 },
  { vaccine: "Measles", administered: 350, target: 500, coverage: 70 },
]

const monthlyTrendData = [
  { month: "Jan", vaccinations: 380, target: 450 },
  { month: "Feb", vaccinations: 395, target: 450 },
  { month: "Mar", vaccinations: 410, target: 450 },
  { month: "Apr", vaccinations: 425, target: 450 },
  { month: "May", vaccinations: 440, target: 450 },
  { month: "Jun", vaccinations: 445, target: 450 },
  { month: "Jul", vaccinations: 450, target: 450 },
  { month: "Aug", vaccinations: 448, target: 450 },
  { month: "Sep", vaccinations: 445, target: 450 },
  { month: "Oct", vaccinations: 440, target: 450 },
]

export default function HospitalVaccinations() {
  const totalAdministered = vaccinationData.reduce((sum, v) => sum + v.administered, 0)
  const totalTarget = vaccinationData.reduce((sum, v) => sum + v.target, 0)
  const overallCoverage = Math.round((totalAdministered / totalTarget) * 100)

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
              <p className="text-xs text-muted-foreground">Hospital Vaccination Tracker</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <p className="text-sm font-medium">Kigali University Hospital</p>
              <p className="text-xs text-muted-foreground">Medical Records Portal</p>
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
              href="/hospital/dashboard"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Activity className="h-5 w-5" />
              Dashboard
            </Link>
            <Link
              href="/hospital/records"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Users className="h-5 w-5" />
              Medical Records
            </Link>
            <Link
              href="/hospital/register-newborn"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Users className="h-5 w-5" />
              Register Newborn
            </Link>
            <Link
              href="/hospital/vaccinations"
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
            >
              <Activity className="h-5 w-5" />
              Vaccination Tracker
            </Link>
            <Link
              href="/hospital/insurance"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <CheckCircle className="h-5 w-5" />
              Insurance Management
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Vaccination Tracker</h1>
              <p className="text-muted-foreground">Monitor vaccination administration and coverage rates</p>
            </div>

            {/* Key Stats */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Administered</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{totalAdministered}</div>
                  <p className="mt-2 text-xs text-muted-foreground">Total vaccines administered</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Overall Coverage</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                    <Activity className="h-5 w-5 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{overallCoverage}%</div>
                  <p className="mt-2 text-xs text-muted-foreground">Average coverage rate</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Target</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{totalTarget}</div>
                  <p className="mt-2 text-xs text-muted-foreground">Total target vaccinations</p>
                </CardContent>
              </Card>
            </div>

            {/* Monthly Trend */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Monthly Vaccination Trend</CardTitle>
                <p className="text-sm text-muted-foreground">Vaccinations administered vs target</p>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="vaccinations" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
                      <Line type="monotone" dataKey="target" stroke="hsl(var(--chart-2))" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: "hsl(var(--chart-2))", r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Vaccine Coverage by Type */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Vaccination Coverage by Type</CardTitle>
                <p className="text-sm text-muted-foreground">Administered vs target for each vaccine</p>
              </CardHeader>
              <CardContent>
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={vaccinationData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="vaccine" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="administered" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="target" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Vaccine Details Table */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Vaccine Administration Details</CardTitle>
                <p className="text-sm text-muted-foreground">Coverage information for each vaccine type</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {vaccinationData.map((vaccine, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border border-border/50 bg-gradient-to-r from-primary/5 to-transparent p-4">
                      <div>
                        <div className="font-semibold">{vaccine.vaccine}</div>
                        <div className="text-sm text-muted-foreground">
                          <span className="font-medium">{vaccine.administered}</span> administered of <span className="font-medium">{vaccine.target}</span> target
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={vaccine.coverage >= 85 ? "bg-success text-success-foreground" : vaccine.coverage >= 75 ? "bg-yellow-500 text-white" : "bg-destructive text-destructive-foreground"}>
                          {vaccine.coverage}%
                        </Badge>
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
