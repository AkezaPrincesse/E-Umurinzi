"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Users, Bell, AlertCircle, MapPin, ArrowLeft, TrendingUp, BarChart3 } from "lucide-react"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const families = [
  {
    id: "F001",
    name: "Mukamana Family",
    address: "Kigali, Gasabo, Remera",
    children: 3,
    missedVaccines: 2,
    lastVisit: "2025-10-20",
    status: "urgent",
  },
  {
    id: "F002",
    name: "Habimana Family",
    address: "Kigali, Kicukiro, Gikondo",
    children: 2,
    missedVaccines: 0,
    lastVisit: "2025-10-25",
    status: "good",
  },
  {
    id: "F003",
    name: "Uwase Family",
    address: "Kigali, Nyarugenge, Nyamirambo",
    children: 1,
    missedVaccines: 1,
    lastVisit: "2025-10-15",
    status: "attention",
  },
  {
    id: "F004",
    name: "Niyonzima Family",
    address: "Kigali, Gasabo, Kimironko",
    children: 4,
    missedVaccines: 0,
    lastVisit: "2025-10-28",
    status: "good",
  },
]

const familyStatusData = [
  { name: "Good", value: 2, fill: "#10b981" },
  { name: "Attention", value: 1, fill: "#f59e0b" },
  { name: "Urgent", value: 1, fill: "#ef4444" },
]

const familyChildrenData = families.map((f) => ({
  name: f.name.split(" ")[0],
  children: f.children,
}))

const missedVaccinesData = families.map((f) => ({
  name: f.name.split(" ")[0],
  missed: f.missedVaccines,
}))

export default function CHWFamilies() {
  const totalFamilies = families.length
  const totalChildren = families.reduce((sum, f) => sum + f.children, 0)
  const totalMissed = families.reduce((sum, f) => sum + f.missedVaccines, 0)
  const goodStatus = families.filter((f) => f.status === "good").length

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/chw/dashboard">
              <Button size="icon" variant="ghost">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="text-sm font-semibold">e-Umurinzi</div>
                <div className="text-xs text-muted-foreground">My Families</div>
              </div>
            </div>
          </div>
          <Button size="icon" variant="ghost">
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{totalFamilies}</div>
              <div className="text-sm text-muted-foreground">Total Families</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{totalChildren}</div>
              <div className="text-sm text-muted-foreground">Total Children</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{totalMissed}</div>
              <div className="text-sm text-muted-foreground">Missed Vaccines</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{goodStatus}</div>
              <div className="text-sm text-muted-foreground">Good Status</div>
            </CardContent>
          </Card>
        </div>

        {/* Family Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Family Status Distribution</CardTitle>
            <p className="text-xs text-muted-foreground">Overview of all assigned families</p>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip />
                  <Pie data={familyStatusData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                    {familyStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Children per Family */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Children per Family</CardTitle>
            <p className="text-xs text-muted-foreground">Number of children assigned</p>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={familyChildrenData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="children" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Missed Vaccines Tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Missed Vaccines by Family</CardTitle>
            <p className="text-xs text-muted-foreground">Families requiring follow-up</p>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={missedVaccinesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="missed" fill="hsl(var(--destructive))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Families List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">All Assigned Families</CardTitle>
            <p className="text-xs text-muted-foreground">Click to view details</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {families.map((family) => (
              <Link
                key={family.id}
                href={`/chw/family/${family.id}`}
                className="block rounded-lg border border-border p-4 transition-all hover:bg-muted hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{family.name}</div>
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {family.address}
                    </div>
                  </div>
                  <Badge
                    className={
                      family.status === "urgent"
                        ? "bg-destructive text-destructive-foreground"
                        : family.status === "attention"
                          ? "bg-yellow-500 text-white"
                          : "bg-success text-success-foreground"
                    }
                  >
                    {family.status === "urgent" ? "Urgent" : family.status === "attention" ? "Attention" : "Good"}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{family.children} children</span>
                    </div>
                    {family.missedVaccines > 0 && (
                      <div className="flex items-center gap-1 text-destructive">
                        <AlertCircle className="h-4 w-4" />
                        <span>{family.missedVaccines} missed</span>
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">Last: {family.lastVisit}</div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card">
        <div className="flex items-center justify-around py-3">
          <Link href="/chw/dashboard" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Home className="h-5 w-5" />
            <span className="text-xs">Dashboard</span>
          </Link>
          <Link href="/chw/families" className="flex flex-col items-center gap-1 text-primary">
            <Users className="h-5 w-5" />
            <span className="text-xs font-medium">Families</span>
          </Link>
          <Link href="/chw/profile" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Users className="h-5 w-5" />
            <span className="text-xs">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
