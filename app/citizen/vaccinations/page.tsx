"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Home, 
  Calendar, 
  User, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  ArrowLeft,
  Syringe,
  CalendarCheck,
  ChevronDown,
  Bell
} from "lucide-react"

// Mock data - in a real app, this would come from an API
const vaccinations = [
  { 
    name: "BCG", 
    date: "2023-11-05", 
    status: "completed",
    description: "Bacille Calmette-Guérin vaccine for tuberculosis",
    nextDose: null
  },
  { 
    name: "Polio 1", 
    date: "2023-12-10", 
    status: "completed",
    description: "Inactivated Polio Vaccine (IPV)",
    nextDose: "Polio 2"
  },
  { 
    name: "DTP 1", 
    date: "2023-12-10", 
    status: "completed",
    description: "Diphtheria, Tetanus, and Pertussis vaccine",
    nextDose: "DTP 2"
  },
  { 
    name: "Polio 2", 
    date: "2024-01-15", 
    status: "completed",
    description: "Inactivated Polio Vaccine (IPV)",
    nextDose: "Polio 3"
  },
  { 
    name: "DTP 2", 
    date: "2024-01-15", 
    status: "completed",
    description: "Diphtheria, Tetanus, and Pertussis vaccine",
    nextDose: "DTP 3"
  },
  { 
    name: "Polio 3", 
    date: "2024-02-20", 
    status: "missed",
    description: "Inactivated Polio Vaccine (IPV)",
    nextDose: "Polio 4"
  },
  { 
    name: "DTP 3", 
    date: "2025-11-15", 
    status: "upcoming",
    description: "Diphtheria, Tetanus, and Pertussis vaccine",
    nextDose: "DTP 4"
  },
  { 
    name: "Measles", 
    date: "2025-12-05", 
    status: "upcoming",
    description: "Measles, Mumps, and Rubella (MMR) vaccine",
    nextDose: "MMR 2"
  },
]

const vaccinationSchedule = [
  { age: "At Birth", vaccines: ["BCG", "OPV 0"] },
  { age: "6 weeks", vaccines: ["OPV 1", "DTP-HepB-Hib 1", "PCV 1", "Rota 1"] },
  { age: "10 weeks", vaccines: ["OPV 2", "DTP-HepB-Hib 2", "PCV 2", "Rota 2"] },
  { age: "14 weeks", vaccines: ["OPV 3", "DTP-HepB-Hib 3", "PCV 3", "IPV 1"] },
  { age: "9 months", vaccines: ["Measles 1", "Yellow Fever"] },
  { age: "12 months", vaccines: ["Hepatitis A 1", "MMR 1"] },
  { age: "15 months", vaccines: ["MMR 2", "Varicella 1"] },
  { age: "18 months", vaccines: ["DTP-HepB-Hib 4", "IPV 2"] },
]

export default function VaccinationPage() {
  const [showSchedule, setShowSchedule] = useState(false)
  
  const completedCount = vaccinations.filter(v => v.status === "completed").length
  const totalCount = vaccinations.length
  const progressPercentage = Math.round((completedCount / totalCount) * 100)
  const upcomingVaccines = vaccinations.filter(v => v.status === "upcoming")
  const missedVaccines = vaccinations.filter(v => v.status === "missed")
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center gap-3">
          <Link href="/citizen/home">
            <Button size="icon" variant="ghost">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Syringe className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-sm font-semibold">Vaccination</div>
              <div className="text-xs text-muted-foreground">Immunization Tracker</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Progress Summary */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Immunization Progress</CardTitle>
            <CardDescription>
              {completedCount} of {totalCount} vaccines completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Completion</span>
                  <span className="text-sm font-medium">{progressPercentage}%</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="rounded-lg border p-3 text-center">
                  <div className="text-2xl font-bold text-green-600">{completedCount}</div>
                  <div className="text-xs text-muted-foreground">Completed</div>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <div className="text-2xl font-bold text-amber-500">{missedVaccines.length}</div>
                  <div className="text-xs text-muted-foreground">Missed</div>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <div className="text-2xl font-bold text-blue-600">{upcomingVaccines.length}</div>
                  <div className="text-xs text-muted-foreground">Upcoming</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Due */}
        {upcomingVaccines.length > 0 && (
          <Card className="border-blue-100 bg-blue-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <CalendarCheck className="h-5 w-5 text-blue-600" />
                Next Vaccine Due
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingVaccines.slice(0, 1).map((vaccine, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                      <Syringe className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{vaccine.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Due on {formatDate(vaccine.date)}
                      </div>
                      <div className="mt-1 text-sm">{vaccine.description}</div>
                      <Button size="sm" className="mt-2">
                        <Bell className="mr-2 h-4 w-4" />
                        Set Reminder
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Missed Vaccines */}
        {missedVaccines.length > 0 && (
          <Card className="border-amber-100 bg-amber-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                Missed Vaccines
              </CardTitle>
              <CardDescription>
                Please schedule these missed vaccinations as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {missedVaccines.map((vaccine, index) => (
                  <div key={index} className="flex items-start gap-3 rounded-lg border border-amber-200 bg-white p-3">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100">
                      <AlertCircle className="h-4 w-4 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{vaccine.name}</div>
                        <Badge variant="destructive" className="text-xs">
                          Missed
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Was due on {formatDate(vaccine.date)}
                      </div>
                      <div className="mt-1 text-sm">{vaccine.description}</div>
                      <div className="mt-2 flex gap-2">
                        <Button size="sm" variant="outline">
                          <CalendarCheck className="mr-2 h-4 w-4" />
                          Schedule Now
                        </Button>
                        <Button size="sm" variant="ghost">
                          <FileText className="mr-2 h-4 w-4" />
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Vaccination History */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Vaccination History</CardTitle>
            <CardDescription>
              Record of all administered vaccines
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vaccinations
                .filter(v => v.status === "completed")
                .map((vaccine, index) => (
                  <div key={index} className="flex items-start gap-3 rounded-lg border p-3">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{vaccine.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Administered on {formatDate(vaccine.date)}
                      </div>
                      <div className="mt-1 text-sm">{vaccine.description}</div>
                      {vaccine.nextDose && (
                        <div className="mt-1 text-xs text-muted-foreground">
                          Next dose: {vaccine.nextDose}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Vaccination Schedule */}
        <Card>
          <CardHeader className="pb-3">
            <button 
              className="flex w-full items-center justify-between"
              onClick={() => setShowSchedule(!showSchedule)}
            >
              <CardTitle className="text-lg">Vaccination Schedule</CardTitle>
              <ChevronDown className={`h-5 w-5 transition-transform ${showSchedule ? 'rotate-180' : ''}`} />
            </button>
            <CardDescription>
              Recommended immunization schedule
            </CardDescription>
          </CardHeader>
          {showSchedule && (
            <CardContent>
              <div className="space-y-4">
                {vaccinationSchedule.map((item, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                    <h4 className="font-medium text-primary">{item.age}</h4>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                      {item.vaccines.map((vaccine, vIndex) => {
                        const isCompleted = vaccinations.some(
                          v => v.name.startsWith(vaccine.split(' ')[0]) && v.status === "completed"
                        )
                        
                        return (
                          <div 
                            key={vIndex} 
                            className={`rounded-md border p-2 text-center text-sm ${isCompleted ? 'border-green-200 bg-green-50' : 'bg-muted/50'}`}
                          >
                            <div className="font-medium">{vaccine}</div>
                            {isCompleted ? (
                              <div className="mt-1 flex items-center justify-center text-xs text-green-600">
                                <CheckCircle className="mr-1 h-3 w-3" />
                                Completed
                              </div>
                            ) : (
                              <div className="mt-1 text-xs text-muted-foreground">
                                Pending
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 rounded-lg bg-muted p-3 text-sm">
                <h4 className="font-medium">About the Immunization Schedule</h4>
                <p className="mt-1 text-muted-foreground">
                  This schedule follows the Rwanda Expanded Programme on Immunization (EPI). 
                  Vaccines protect against serious diseases. Please ensure your child receives 
                  all recommended vaccines on time.
                </p>
              </div>
            </CardContent>
          )}
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card">
        <div className="flex items-center justify-around py-3">
          <Link href="/citizen/home" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link href="/citizen/records" className="flex flex-col items-center gap-1 text-muted-foreground">
            <FileText className="h-5 w-5" />
            <span className="text-xs">Records</span>
          </Link>
          <Link href="/citizen/vaccinations" className="flex flex-col items-center gap-1 text-primary">
            <Syringe className="h-5 w-5" />
            <span className="text-xs font-medium">Vaccines</span>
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
