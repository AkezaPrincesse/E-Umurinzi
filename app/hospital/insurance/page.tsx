"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Activity, Users, CheckCircle, Shield, AlertCircle, TrendingUp } from "lucide-react"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const insuranceData = [
  { name: "RSSB", patients: 2450, percentage: 65 },
  { name: "Private Insurance", patients: 800, percentage: 21 },
  { name: "Uninsured", patients: 500, percentage: 14 },
]

const insuranceChartData = [
  { name: "RSSB", value: 65, fill: "#3b82f6" },
  { name: "Private Insurance", value: 21, fill: "#10b981" },
  { name: "Uninsured", value: 14, fill: "#ef4444" },
]

const monthlyInsuranceData = [
  { month: "Jan", insured: 3100, uninsured: 150 },
  { month: "Feb", insured: 3150, uninsured: 140 },
  { month: "Mar", insured: 3200, uninsured: 130 },
  { month: "Apr", insured: 3250, uninsured: 120 },
  { month: "May", insured: 3300, uninsured: 110 },
  { month: "Jun", insured: 3350, uninsured: 100 },
  { month: "Jul", insured: 3400, uninsured: 90 },
  { month: "Aug", insured: 3420, uninsured: 80 },
  { month: "Sep", insured: 3450, uninsured: 70 },
  { month: "Oct", insured: 3450, uninsured: 50 },
]

export default function HospitalInsurance() {
  const totalPatients = insuranceData.reduce((sum, i) => sum + i.patients, 0)
  const insuredPatients = insuranceData.filter(i => i.name !== "Uninsured").reduce((sum, i) => sum + i.patients, 0)
  const uninsuredPatients = insuranceData.find(i => i.name === "Uninsured")?.patients || 0
  const insuranceRate = Math.round((insuredPatients / totalPatients) * 100)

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
              <p className="text-xs text-muted-foreground">Hospital Insurance Management</p>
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
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Activity className="h-5 w-5" />
              Vaccination Tracker
            </Link>
            <Link
              href="/hospital/insurance"
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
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
              <h1 className="text-3xl font-bold">Insurance Management</h1>
              <p className="text-muted-foreground">Monitor patient insurance coverage and enrollment</p>
            </div>

            {/* Key Stats */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{totalPatients}</div>
                  <p className="mt-2 text-xs text-muted-foreground">Total registered patients</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Insured Patients</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{insuredPatients}</div>
                  <p className="mt-2 text-xs text-muted-foreground">{insuranceRate}% of total patients</p>
                </CardContent>
              </Card>

              <Card className="border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Uninsured Patients</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{uninsuredPatients}</div>
                  <p className="mt-2 text-xs text-muted-foreground">{Math.round((uninsuredPatients / totalPatients) * 100)}% of total patients</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Insurance Rate</CardTitle>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{insuranceRate}%</div>
                  <p className="mt-2 text-xs text-muted-foreground">Coverage rate</p>
                </CardContent>
              </Card>
            </div>

            {/* Insurance Distribution */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="shadow-md border-primary/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Insurance Distribution</CardTitle>
                  <p className="text-sm text-muted-foreground">Patient breakdown by insurance type</p>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Tooltip />
                        <Pie data={insuranceChartData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}%`} outerRadius={80} fill="#8884d8" dataKey="value">
                          {insuranceChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Insurance Enrollment Trend */}
              <Card className="shadow-md border-primary/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Insurance Enrollment Trend</CardTitle>
                  <p className="text-sm text-muted-foreground">Insured vs uninsured patients over time</p>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthlyInsuranceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="insured" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="uninsured" fill="hsl(var(--destructive))" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Insurance Providers Details */}
            <Card className="shadow-md border-primary/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Insurance Provider Details</CardTitle>
                <p className="text-sm text-muted-foreground">Patient count by insurance provider</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insuranceData.map((provider, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border border-border/50 bg-gradient-to-r from-primary/5 to-transparent p-4">
                      <div>
                        <div className="font-semibold">{provider.name}</div>
                        <div className="text-sm text-muted-foreground">
                          <span className="font-medium">{provider.patients}</span> patients registered
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={provider.name === "Uninsured" ? "destructive" : "default"}>
                          {provider.percentage}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Enrollment Actions */}
            <Card className="shadow-md border-green-500/10 bg-green-500/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Insurance Enrollment Support</CardTitle>
                <p className="text-sm text-muted-foreground">Help uninsured patients enroll</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="rounded-lg bg-white/50 p-4">
                    <div className="mb-2 font-semibold">Uninsured Patients Requiring Support</div>
                    <div className="text-sm text-muted-foreground mb-3">
                      There are currently <span className="font-bold text-destructive">{uninsuredPatients}</span> uninsured patients who need insurance enrollment assistance.
                    </div>
                    <Button className="w-full">Initiate Enrollment Drive</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
