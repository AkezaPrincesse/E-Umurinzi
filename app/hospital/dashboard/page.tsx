"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Activity, Users, TrendingUp, AlertCircle, CheckCircle, Calendar, ChevronLeft, ChevronRight, LogOut, Search } from "lucide-react"
import { useRouter } from "next/navigation"

const allPatients = [
  { id: "RW001234", name: "Uwase Marie", age: 2, insurance: "Active", status: "up-to-date", lastVisit: "2025-10-15" },
  { id: "RW001235", name: "Mugisha Jean", age: 5, insurance: "Active", status: "missed", lastVisit: "2025-09-20" },
  {
    id: "RW001236",
    name: "Iradukunda Grace",
    age: 1,
    insurance: "Expired",
    status: "up-to-date",
    lastVisit: "2025-10-20",
  },
  { id: "RW001237", name: "Niyonzima David", age: 3, insurance: "Active", status: "upcoming", lastVisit: "2025-10-10" },
  { id: "RW001238", name: "Mukamana Sarah", age: 4, insurance: "None", status: "missed", lastVisit: "2025-08-30" },
  { id: "RW001239", name: "Habimana Eric", age: 6, insurance: "Active", status: "up-to-date", lastVisit: "2025-10-25" },
  { id: "RW001240", name: "Kamanzi Alice", age: 3, insurance: "Active", status: "up-to-date", lastVisit: "2025-10-22" },
  { id: "RW001241", name: "Nyirambogo Paul", age: 4, insurance: "Active", status: "missed", lastVisit: "2025-09-15" },
  { id: "RW001242", name: "Gatsinzi Mary", age: 2, insurance: "Expired", status: "upcoming", lastVisit: "2025-10-18" },
  { id: "RW001243", name: "Iradukunda John", age: 5, insurance: "Active", status: "up-to-date", lastVisit: "2025-10-20" },
]

export default function HospitalDashboard() {
  const router = useRouter()
  
  const handleLogout = () => {
    router.push("/signin")
  }
  
  const [searchTerm, setSearchTerm] = useState("")
  const [insuranceFilter, setInsuranceFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const filteredPatients = allPatients.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) || patient.id.includes(searchTerm)
    const matchesInsurance = insuranceFilter === "all" || patient.insurance === insuranceFilter
    const matchesStatus = statusFilter === "all" || patient.status === statusFilter
    return matchesSearch && matchesInsurance && matchesStatus
  })

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedPatients = filteredPatients.slice(startIndex, startIndex + itemsPerPage)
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
            <span className="text-sm text-muted-foreground">Kigali University Hospital</span>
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
              href="/hospital/dashboard"
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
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
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <CheckCircle className="h-5 w-5" />
              Insurance Status
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Patients</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-muted-foreground">+12% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Vaccinations Today</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">23</div>
                  <p className="text-xs text-muted-foreground">8 pending appointments</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Missed Vaccines</CardTitle>
                  <AlertCircle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">15</div>
                  <p className="text-xs text-muted-foreground">Require follow-up</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Insured Patients</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">89%</div>
                  <p className="text-xs text-muted-foreground">1,110 of 1,247</p>
                </CardContent>
              </Card>
            </div>

            {/* Patient List with Filters */}
            <Card>
              <CardHeader>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <CardTitle>Registered Patients</CardTitle>
                    <Button>Add Patient</Button>
                  </div>
                  
                  {/* Filters and Search */}
                  <div className="space-y-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input 
                        placeholder="Search by name or ID..." 
                        className="w-full pl-9" 
                        value={searchTerm}
                        onChange={(e) => {
                          setSearchTerm(e.target.value)
                          setCurrentPage(1)
                        }}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Insurance Status</label>
                        <select 
                          value={insuranceFilter}
                          onChange={(e) => {
                            setInsuranceFilter(e.target.value)
                            setCurrentPage(1)
                          }}
                          className="w-full mt-1 rounded-md border border-border bg-background px-3 py-2 text-sm"
                        >
                          <option value="all">All Insurance</option>
                          <option value="Active">Active</option>
                          <option value="Expired">Expired</option>
                          <option value="None">None</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Vaccination Status</label>
                        <select 
                          value={statusFilter}
                          onChange={(e) => {
                            setStatusFilter(e.target.value)
                            setCurrentPage(1)
                          }}
                          className="w-full mt-1 rounded-md border border-border bg-background px-3 py-2 text-sm"
                        >
                          <option value="all">All Status</option>
                          <option value="up-to-date">Up to Date</option>
                          <option value="missed">Missed</option>
                          <option value="upcoming">Upcoming</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {paginatedPatients.length > 0 ? (
                    paginatedPatients.map((patient) => (
                    <Link
                      key={patient.id}
                      href={`/hospital/patient/${patient.id}`}
                      className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                          {patient.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium">{patient.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Health ID: {patient.id} • Age: {patient.age} years
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            Insurance:{" "}
                            <Badge
                              variant={
                                patient.insurance === "Active"
                                  ? "default"
                                  : patient.insurance === "Expired"
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {patient.insurance}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">Last visit: {patient.lastVisit}</div>
                        </div>
                        <Badge
                          className={
                            patient.status === "up-to-date"
                              ? "bg-success text-success-foreground"
                              : patient.status === "missed"
                                ? "bg-destructive text-destructive-foreground"
                                : "bg-yellow-500 text-white"
                          }
                        >
                          {patient.status === "up-to-date"
                            ? "Up to date"
                            : patient.status === "missed"
                              ? "Missed vaccine"
                              : "Upcoming"}
                        </Badge>
                      </div>
                    </Link>
                    ))
                  ) : (
                    <div className="py-8 text-center text-muted-foreground">
                      No patients found matching your filters.
                    </div>
                  )}
                </div>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <div className="text-sm text-muted-foreground">
                      Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredPatients.length)} of {filteredPatients.length} patients
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      
                      <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <Button
                            key={page}
                            variant={currentPage === page ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                            className="w-8"
                          >
                            {page}
                          </Button>
                        ))}
                      </div>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
