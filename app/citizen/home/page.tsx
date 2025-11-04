"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Calendar, User, Bell, CheckCircle, Clock, AlertCircle, ChevronDown, FileText, LogOut, Syringe, CreditCard } from "lucide-react"
import { useRouter } from "next/navigation"

const vaccinations = [
  { name: "BCG", date: "2023-11-05", status: "completed" },
  { name: "Polio 1", date: "2023-12-10", status: "completed" },
  { name: "DTP 1", date: "2023-12-10", status: "completed" },
  { name: "Polio 2", date: "2024-01-15", status: "completed" },
  { name: "DTP 2", date: "2024-01-15", status: "completed" },
  { name: "Polio 3", date: "2024-02-20", status: "missed" },
  { name: "DTP 3", date: "2025-11-15", status: "upcoming" },
  { name: "Measles", date: "2025-12-05", status: "upcoming" },
]

export default function CitizenHome() {
  const router = useRouter()
  const [showPatientId, setShowPatientId] = useState(false)
  const patientId = "RW001234"

  const handleLogout = () => {
    router.push("/signin")
  }

  const completedCount = vaccinations.filter((v) => v.status === "completed").length
  const totalCount = vaccinations.length
  const progressPercentage = Math.round((completedCount / totalCount) * 100)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-sm font-semibold">e-Umurinzi</div>
              <div className="text-xs text-muted-foreground">Health Tracker</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Button size="sm" variant="outline" onClick={() => setShowPatientId(!showPatientId)} className="gap-1">
                My Patient ID
                <ChevronDown className="h-3 w-3" />
              </Button>
              {showPatientId && (
                <div className="absolute right-0 top-full z-10 mt-1 rounded-lg border border-border bg-card p-3 shadow-lg">
                  <p className="text-xs text-muted-foreground">Your Patient ID</p>
                  <p className="font-mono text-sm font-semibold">{patientId}</p>
                </div>
              )}
            </div>
            <Button size="icon" variant="ghost">
              <Bell className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="ghost" onClick={handleLogout} title="Logout">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Quick Actions */}
        <Card>
          <CardContent className="p-4">
            <h3 className="mb-3 text-sm font-medium">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/citizen/vaccinations">
                <Button variant="outline" className="h-auto w-full flex-col gap-2 py-3">
                  <Syringe className="h-5 w-5 text-primary" />
                  <span>Vaccinations</span>
                  <span className="text-xs font-normal text-muted-foreground">Schedule & history</span>
                </Button>
              </Link>
              <Link href="/citizen/records">
                <Button variant="outline" className="h-auto w-full flex-col gap-2 py-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <span>Records</span>
                  <span className="text-xs font-normal text-muted-foreground">View medical history</span>
                </Button>
              </Link>
              <Link href="/citizen/appointments">
                <Button variant="outline" className="h-auto w-full flex-col gap-2 py-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Appointments</span>
                  <span className="text-xs font-normal text-muted-foreground">Book or view</span>
                </Button>
              </Link>
              <Link href="/citizen/insurance">
                <Button variant="outline" className="h-auto w-full flex-col gap-2 py-3">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <span>Insurance</span>
                  <span className="text-xs font-normal text-muted-foreground">Coverage & claims</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Child Info Card */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">
                U
              </div>
              <div className="flex-1">
                <div className="text-lg font-semibold">Uwase Marie</div>
                <div className="text-sm text-muted-foreground">Health ID: {patientId}</div>
                <div className="text-sm text-muted-foreground">Age: 2 years • DOB: 05 Nov 2023</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Health Summary</CardTitle>
            <p className="text-sm text-muted-foreground">
              Overview of your health records
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Last Check-up</p>
                    <p className="text-sm text-muted-foreground">October 15, 2025</p>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/citizen/records">View Records</Link>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border p-3">
                  <div className="flex items-center gap-2">
                    <Syringe className="h-4 w-4 text-blue-500" />
                    <span className="font-medium">Vaccinations</span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-2xl font-bold">{completedCount}</span>
                    <span className="text-sm text-muted-foreground">/ {totalCount}</span>
                  </div>
                  <Button variant="link" className="h-auto p-0 text-xs" asChild>
                    <Link href="/citizen/vaccinations">View details</Link>
                  </Button>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-green-500" />
                    <span className="font-medium">Medical Records</span>
                  </div>
                  <div className="mt-1 text-2xl font-bold">24</div>
                  <Button variant="link" className="h-auto p-0 text-xs" asChild>
                    <Link href="/citizen/records">View all</Link>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card">
        <div className="flex items-center justify-around py-3">
          <Link href="/citizen/home" className="flex flex-col items-center gap-1 text-primary">
            <Home className="h-5 w-5" />
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link href="/citizen/appointments" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Calendar className="h-5 w-5" />
            <span className="text-xs">Appointments</span>
          </Link>
          <Link href="/citizen/profile" className="flex flex-col items-center gap-1 text-muted-foreground">
            <User className="h-5 w-5" />
            <span className="text-xs">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
