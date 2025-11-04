"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Home, Calendar, User, Pill, ArrowLeft, ChevronLeft, ChevronRight, FileText, Stethoscope, Syringe, Activity } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

const patientData = {
  name: "Uwase Marie",
  id: "RW001234",
  age: 2,
  dob: "2023-11-05",
  bloodType: "O+",
  weight: "14.2 kg",
  height: "92 cm",
  bmi: "16.8",
  criticalInfo: {
    chronicDiseases: ["None"],
    allergies: ["Penicillin"],
    permanentConditions: ["None"],
  },
  vitals: [
    { date: "Oct 15", temperature: 36.8, heartRate: 98, bloodPressure: "95/60" },
    { date: "Sep 20", temperature: 37.1, heartRate: 102, bloodPressure: "96/61" },
    { date: "Aug 10", temperature: 38.2, heartRate: 105, bloodPressure: "97/62" },
    { date: "Jul 05", temperature: 36.9, heartRate: 99, bloodPressure: "94/59" },
  ],
  records: [
    {
      date: "2025-10-15",
      type: "Vaccination",
      description: "Polio 2 vaccine administered",
      medicine: "Polio Vaccine (IPV)",
      provider: "Dr. Mukasa",
      facility: "Kigali University Hospital",
      notes: "Well tolerated, no adverse reactions",
    },
    {
      date: "2025-09-20",
      type: "Check-up",
      description: "Routine health check-up",
      medicine: "Vitamin D supplement",
      provider: "Dr. Uwera",
      facility: "Kigali University Hospital",
      notes: "Growth and development on track",
    },
    {
      date: "2025-08-10",
      type: "Treatment",
      description: "Treated for mild fever",
      medicine: "Paracetamol 120mg",
      provider: "Dr. Habimana",
      facility: "Kigali University Hospital",
      notes: "Fever resolved within 48 hours",
    },
    {
      date: "2025-07-05",
      type: "Vaccination",
      description: "DTP 1 vaccine administered",
      medicine: "DTP Vaccine",
      provider: "Dr. Mukasa",
      facility: "Kigali University Hospital",
      notes: "Standard immunization schedule",
    },
  ],
}


export default function CitizenRecords() {
  const router = useRouter()
  const [selectedYear, setSelectedYear] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 3

  const handleBack = () => {
    router.push('/citizen/home')
  }

  // Get unique years from records
  const years = Array.from(new Set(patientData.records.map(r => r.date.split("-")[0]))).sort().reverse()
  
  // Filter records by year
  const filteredRecords = selectedYear === "all" 
    ? patientData.records 
    : patientData.records.filter(r => r.date.startsWith(selectedYear))
  
  // Pagination
  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedRecords = filteredRecords.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={handleBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Medical Records</h1>
              <p className="text-sm text-muted-foreground">View and manage your health records</p>
            </div>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/citizen/records/new">Add Record</Link>
          </Button>
        </div>
      </header>

      {/* Quick Actions */}
      <div className="p-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Commonly used actions</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            <Button variant="outline" className="h-auto flex-col gap-2 py-3 bg-transparent">
              <FileText className="h-5 w-5" />
              <span className="text-sm">View All</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-3 bg-transparent">
              <Stethoscope className="h-5 w-5" />
              <span className="text-sm">Doctors</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-3 bg-transparent">
              <Syringe className="h-5 w-5" />
              <span className="text-sm">Vaccines</span>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Patient Info */}
      <Card className="border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Patient Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">
              {patientData.name.charAt(0)}
            </div>
            <div>
              <div className="text-lg font-semibold">{patientData.name}</div>
              <div className="text-sm text-muted-foreground">ID: {patientData.id}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-muted p-3">
              <span className="text-muted-foreground">Date of Birth</span>
              <div className="font-semibold">{patientData.dob}</div>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <span className="text-muted-foreground">Age</span>
              <div className="font-semibold">{patientData.age} years</div>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <span className="text-muted-foreground">Blood Type</span>
              <div className="font-semibold">{patientData.bloodType}</div>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <span className="text-muted-foreground">BMI</span>
              <div className="font-semibold">{patientData.bmi}</div>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <span className="text-muted-foreground">Weight</span>
              <div className="font-semibold">{patientData.weight}</div>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <span className="text-muted-foreground">Height</span>
              <div className="font-semibold">{patientData.height}</div>
            </div>
          </div>
          
          {/* Year Filter Dropdown */}
          <div className="mt-4 flex items-center gap-3">
            <label className="text-sm font-medium text-muted-foreground">Filter by year:</label>
            <select 
              value={selectedYear}
              onChange={(e) => {
                setSelectedYear(e.target.value)
                setCurrentPage(1)
              }}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="all">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          
          <p className="mt-2 text-xs text-muted-foreground">Sorted by most recent</p>
        </CardContent>
      </Card>

      <main className="p-4 space-y-4">
      {/* Records List */}
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Medical Records</CardTitle>
          <div className="flex items-center justify-between">
            <CardDescription>Your medical history</CardDescription>
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-muted-foreground">Filter by year:</label>
              <select 
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value)
                  setCurrentPage(1)
                }}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
              >
                <option value="all">All Years</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
              {paginatedRecords.length > 0 ? (
                paginatedRecords.map((record, index) => (
                <Link 
                  key={index} 
                  href={`/citizen/records/record-${index}`}
                  className="block rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <Badge
                      variant={
                        record.type === "Vaccination"
                          ? "default"
                          : record.type === "Treatment"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {record.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{record.date}</span>
                  </div>
                  <p className="mb-2 text-sm font-semibold">{record.description}</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <Pill className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Medicine:</span>
                      <span className="font-medium">{record.medicine}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Provider:</span>
                      <span className="font-medium">{record.provider}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Facility:</span>
                      <span className="font-medium">{record.facility}</span>
                    </div>
                    <div className="rounded-lg bg-muted p-2">
                      <span className="text-muted-foreground">Notes:</span> {record.notes}
                    </div>
                  </div>
                </Link>
                ))
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  No records found for the selected year.
                </div>
              )}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <div className="text-sm text-muted-foreground">
                  Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredRecords.length)} of {filteredRecords.length} records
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
