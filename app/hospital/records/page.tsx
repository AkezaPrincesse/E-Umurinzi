"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Heart, Search, Users, Activity, AlertTriangle, Pill, ChevronLeft, ChevronRight, Plus } from "lucide-react"

// Mock medical records data
const medicalRecordsData: Record<string, any> = {
  RW001234: {
    name: "Uwase Marie",
    age: 2,
    dob: "2023-11-05",
    bloodType: "O+",
    criticalInfo: {
      chronicDiseases: ["None"],
      allergies: ["Penicillin"],
      permanentConditions: ["None"],
    },
    records: [
      {
        date: "2025-10-15",
        type: "Vaccination",
        description: "Polio 2 vaccine administered",
        medicine: "Polio Vaccine (IPV)",
        provider: "Dr. Mukasa",
        facility: "Kigali University Hospital",
      },
      {
        date: "2025-09-20",
        type: "Check-up",
        description: "Routine health check-up",
        medicine: "Vitamin D supplement",
        provider: "Dr. Uwera",
        facility: "Kigali University Hospital",
      },
      {
        date: "2025-08-10",
        type: "Treatment",
        description: "Treated for mild fever",
        medicine: "Paracetamol 120mg",
        provider: "Dr. Habimana",
        facility: "Kigali University Hospital",
      },
      {
        date: "2025-07-05",
        type: "Vaccination",
        description: "DTP 1 vaccine administered",
        medicine: "DTP Vaccine",
        provider: "Dr. Mukasa",
        facility: "Kigali University Hospital",
      },
      {
        date: "2025-06-15",
        type: "Check-up",
        description: "6-month wellness visit",
        medicine: "None",
        provider: "Dr. Uwera",
        facility: "Kigali University Hospital",
      },
      {
        date: "2020-06-15",
        type: "Check-up",
        description: "6-month wellness visit",
        medicine: "None",
        provider: "Dr. Uwera",
        facility: "Kigali University Hospital",
      },
    ],
  },
  RW001235: {
    name: "Mugisha Jean",
    age: 5,
    dob: "2020-03-12",
    bloodType: "A+",
    criticalInfo: {
      chronicDiseases: ["Asthma (mild)"],
      allergies: ["Peanuts", "Dust mites"],
      permanentConditions: ["Requires inhaler"],
    },
    records: [
      {
        date: "2025-10-20",
        type: "Treatment",
        description: "Asthma follow-up",
        medicine: "Salbutamol inhaler",
        provider: "Dr. Nkunda",
        facility: "Kigali University Hospital",
      },
      {
        date: "2025-09-15",
        type: "Check-up",
        description: "Annual physical examination",
        medicine: "None",
        provider: "Dr. Uwera",
        facility: "Kigali University Hospital",
      },
    ],
  },
}

export default function MedicalRecordsSearch() {
  const [searchId, setSearchId] = useState("")
  const [patientData, setPatientData] = useState<any>(null)
  const [notFound, setNotFound] = useState(false)
  const [selectedYear, setSelectedYear] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 3

  const handleSearch = () => {
    if (medicalRecordsData[searchId]) {
      setPatientData(medicalRecordsData[searchId])
      setNotFound(false)
    } else {
      setPatientData(null)
      setNotFound(true)
    }
  }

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
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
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
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-5xl space-y-6">
            {/* Search Section */}
            <Card>
              <CardHeader>
                <CardTitle>Search Patient Medical Records</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Enter Patient ID (e.g., RW001234)"
                      className="pl-9"
                      value={searchId}
                      onChange={(e) => setSearchId(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    />
                  </div>
                  <Button onClick={handleSearch}>Search</Button>
                </div>
                {notFound && (
                  <p className="mt-2 text-sm text-destructive">Patient ID not found. Please check and try again.</p>
                )}
              </CardContent>
            </Card>

            {/* Patient Records Display */}
            {patientData && (
              <>
                {/* Patient Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Patient Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-semibold">{patientData.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Patient ID</p>
                        <p className="font-semibold">{searchId}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date of Birth</p>
                        <p className="font-semibold">{patientData.dob}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Age</p>
                        <p className="font-semibold">{patientData.age} years</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Blood Type</p>
                        <p className="font-semibold">{patientData.bloodType}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Add Record Button */}
                <div className="flex gap-2">
                  <Link href={`/hospital/add-record?patientId=${searchId}`} className="flex-1">
                    <Button className="w-full">
                      <Plus className="mr-2 h-4 w-4" />
                      Add New Medical Record
                    </Button>
                  </Link>
                </div>

                {/* Critical Information - Highlighted */}
                <Card className="border-destructive bg-destructive/5">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      <CardTitle className="text-destructive">Critical Information</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="mb-2 text-sm font-semibold text-destructive">Allergies</p>
                      <div className="flex flex-wrap gap-2">
                        {patientData.criticalInfo.allergies.map((allergy: string, index: number) => (
                          <Badge key={index} variant="destructive">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-sm font-semibold text-destructive">Chronic Diseases</p>
                      <div className="flex flex-wrap gap-2">
                        {patientData.criticalInfo.chronicDiseases.map((disease: string, index: number) => (
                          <Badge key={index} variant="destructive">
                            {disease}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-sm font-semibold text-destructive">Permanent Conditions</p>
                      <div className="flex flex-wrap gap-2">
                        {patientData.criticalInfo.permanentConditions.map((condition: string, index: number) => (
                          <Badge key={index} variant="destructive">
                            {condition}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Medical History */}
                <Card>
                  <CardHeader>
                    <div className="space-y-3">
                      <div>
                        <CardTitle>Complete Medical History</CardTitle>
                        <p className="text-sm text-muted-foreground">Sorted by most recent</p>
                      </div>
                      
                      {/* Year Filter Dropdown */}
                      <div className="flex items-center gap-3">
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
                          {Array.from(new Set(patientData.records.map((r: any) => r.date.split("-")[0]))).sort().reverse().map((year: any) => (
                            <option key={year} value={year}>{year}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {(() => {
                        const filteredRecords = selectedYear === "all" 
                          ? patientData.records 
                          : patientData.records.filter((r: any) => r.date.startsWith(selectedYear))
                        
                        const totalPages = Math.ceil(filteredRecords.length / itemsPerPage)
                        const startIndex = (currentPage - 1) * itemsPerPage
                        const paginatedRecords = filteredRecords.slice(startIndex, startIndex + itemsPerPage)
                        
                        return (
                          <>
                            {paginatedRecords.length > 0 ? (
                              paginatedRecords.map((record: any, index: number) => (
                                <Link 
                                  href={`/hospital/records/${record.id || index}`} 
                                  key={index}
                                  className="block hover:bg-muted/50 rounded-lg transition-colors"
                                >
                                  <div className="rounded-lg border border-border p-4">
                                    <div className="mb-2 flex items-start justify-between">
                                      <div className="flex items-center gap-2">
                                        <Badge
                                          variant={
                                            record.type === "Vaccination"
                                              ? "default"
                                              : record.type === "Treatment"
                                                ? "secondary"
                                                : "outline"
                                          }
                                        >
                                          {record.type}
                                        </Badge>
                                        <span className="text-sm text-muted-foreground">{record.date}</span>
                                      </div>
                                    </div>
                                    <p className="mb-2 font-semibold">{record.description}</p>
                                    <div className="grid gap-2 text-sm md:grid-cols-2">
                                      <div className="flex items-center gap-2">
                                        <Pill className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-muted-foreground">Medicine:</span>
                                        <span className="font-medium">{record.medicine}</span>
                                      </div>
                                      <div>
                                        <span className="text-muted-foreground">Provider:</span>{" "}
                                        <span className="font-medium">{record.provider}</span>
                                      </div>
                                      <div className="md:col-span-2">
                                        <span className="text-muted-foreground">Facility:</span>{" "}
                                        <span className="font-medium">{record.facility}</span>
                                      </div>
                                    </div>
                                  </div>
                                </Link>
                              ))
                            ) : (
                              <div className="py-8 text-center text-muted-foreground">
                                No records found for the selected year.
                              </div>
                            )}
                            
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
                          </>
                        )
                      })()}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
