import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Heart, Search, Shield, AlertCircle, CheckCircle, Clock, Activity } from "lucide-react"

const citizens = [
  {
    id: "RW001234",
    name: "Uwase Marie",
    age: 2,
    district: "Kigali",
    insurance: "Active",
    provider: "RAMA",
    expiry: "2026-03-15",
  },
  {
    id: "RW001235",
    name: "Mugisha Jean",
    age: 5,
    district: "Musanze",
    insurance: "Expired",
    provider: "MMI",
    expiry: "2025-08-20",
  },
  {
    id: "RW001236",
    name: "Iradukunda Grace",
    age: 1,
    district: "Huye",
    insurance: "None",
    provider: null,
    expiry: null,
  },
  {
    id: "RW001237",
    name: "Niyonzima David",
    age: 3,
    district: "Rubavu",
    insurance: "Active",
    provider: "RAMA",
    expiry: "2026-01-10",
  },
  {
    id: "RW001238",
    name: "Mukamana Sarah",
    age: 4,
    district: "Nyagatare",
    insurance: "None",
    provider: null,
    expiry: null,
  },
  {
    id: "RW001239",
    name: "Habimana Eric",
    age: 6,
    district: "Kigali",
    insurance: "Pending",
    provider: "RAMA",
    expiry: null,
  },
]

export default function InsuranceManagement() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">e-Umurinzi</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Ministry of Health - Admin Portal</span>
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
              <Activity className="h-5 w-5" />
              Regional Coverage
            </Link>
            <Link
              href="/government/insurance"
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
            >
              <Shield className="h-5 w-5" />
              Insurance Management
            </Link>
            <Link
              href="/government/chw"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Activity className="h-5 w-5" />
              CHW Performance
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Insurance Management</h1>
              <p className="text-muted-foreground">Monitor and manage citizen insurance enrollment status</p>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Insured</CardTitle>
                  <CheckCircle className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">11.4M</div>
                  <p className="text-xs text-muted-foreground">89% of population</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Uninsured</CardTitle>
                  <AlertCircle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1.4M</div>
                  <p className="text-xs text-muted-foreground">11% of population</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Expired Policies</CardTitle>
                  <Clock className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">234K</div>
                  <p className="text-xs text-muted-foreground">Need renewal</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending Applications</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12.5K</div>
                  <p className="text-xs text-muted-foreground">Awaiting approval</p>
                </CardContent>
              </Card>
            </div>

            {/* Citizens List */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Citizens Insurance Status</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="Search by name or ID..." className="w-64 pl-9" />
                    </div>
                    <Button>Start Enrollment Drive</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {citizens.map((citizen) => (
                    <div
                      key={citizen.id}
                      className="flex items-center justify-between rounded-lg border border-border p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                          {citizen.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium">{citizen.name}</div>
                          <div className="text-sm text-muted-foreground">
                            ID: {citizen.id} • Age: {citizen.age} years • {citizen.district}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          {citizen.insurance === "Active" && (
                            <>
                              <div className="text-sm font-medium">
                                <Badge variant="default" className="gap-1">
                                  <CheckCircle className="h-3 w-3" />
                                  Active
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {citizen.provider} • Expires: {citizen.expiry}
                              </div>
                            </>
                          )}
                          {citizen.insurance === "Expired" && (
                            <>
                              <div className="text-sm font-medium">
                                <Badge variant="secondary" className="gap-1">
                                  <Clock className="h-3 w-3" />
                                  Expired
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {citizen.provider} • Expired: {citizen.expiry}
                              </div>
                            </>
                          )}
                          {citizen.insurance === "None" && (
                            <>
                              <div className="text-sm font-medium">
                                <Badge variant="destructive" className="gap-1">
                                  <AlertCircle className="h-3 w-3" />
                                  Uninsured
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">No active policy</div>
                            </>
                          )}
                          {citizen.insurance === "Pending" && (
                            <>
                              <div className="text-sm font-medium">
                                <Badge variant="outline" className="gap-1">
                                  <Clock className="h-3 w-3" />
                                  Pending
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">{citizen.provider} • Under review</div>
                            </>
                          )}
                        </div>
                        {citizen.insurance === "None" && (
                          <Button size="sm" className="gap-1">
                            <Shield className="h-4 w-4" />
                            Enroll Now
                          </Button>
                        )}
                        {citizen.insurance === "Expired" && (
                          <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                            <Shield className="h-4 w-4" />
                            Renew Policy
                          </Button>
                        )}
                        {citizen.insurance === "Active" && (
                          <Button size="sm" variant="ghost">
                            View Details
                          </Button>
                        )}
                        {citizen.insurance === "Pending" && (
                          <Button size="sm" variant="outline">
                            Review
                          </Button>
                        )}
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
