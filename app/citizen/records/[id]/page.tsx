"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Activity, 
  Thermometer, 
  Heart, 
  Droplet, 
  FileText,
  CheckCircle,
  Stethoscope,
  Syringe,
  ClipboardCheck,
  FileCheck,
  CalendarCheck,
  Pill,
  Home
} from "lucide-react"
import { useRouter } from "next/navigation"

// Mock data - in a real app, this would come from an API
const recordDetails = {
  id: "REC001",
  date: "2025-10-15",
  type: "Vaccination",
  description: "Polio 2 vaccine administered",
  medicine: "Polio Vaccine (IPV)",
  provider: "Dr. Mukasa",
  facility: "Kigali University Hospital",
  notes: "Well tolerated, no adverse reactions. Patient was in good health during the visit.",
  symptoms: "None reported",
  diagnosis: "Routine immunization",
  treatmentPlan: "Administer Polio 2 vaccine as per national immunization schedule",
  followUpDate: "2025-11-15",
  vitals: {
    temperature: 36.8,
    heartRate: 98,
    bloodPressure: "95/60",
    respiratoryRate: "16",
    oxygenSaturation: "98%"
  },
  vaccineAdministered: "Polio 2 (IPV)",
  vaccineRoute: "Intramuscular",
  vaccineLot: "POL-2025-10-001",
  nextVaccine: {
    name: "DTP 3",
    date: "2025-11-15"
  },
  additionalNotes: "Mother was provided with information about possible mild side effects and when to seek medical attention."
}

export default function RecordDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const record = recordDetails // In a real app, fetch by ID from API
  
  const handleBack = () => {
    router.push('/citizen/records')
  }
  
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center gap-3">
          <Button size="icon" variant="ghost" onClick={handleBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <FileText className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-sm font-semibold">Medical Record</div>
              <div className="text-xs text-muted-foreground">Details</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Record Header */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{record.description}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(record.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  <span>•</span>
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
                </div>
              </div>
              {record.type === "Vaccination" && (
                <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                  <CheckCircle className="mr-1 inline h-3 w-3" /> Completed
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Provider & Facility */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>Provider</span>
                </div>
                <p className="font-medium">{record.provider}</p>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="h-4 w-4" />
                  <span>Facility</span>
                </div>
                <p className="font-medium">{record.facility}</p>
              </div>
            </div>

            {/* Vitals */}
            {record.vitals && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-medium">
                  <Activity className="h-4 w-4" />
                  Vital Signs
                </h3>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg border p-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Thermometer className="h-4 w-4" />
                      <span>Temperature</span>
                    </div>
                    <p className="text-lg font-semibold">{record.vitals.temperature}°C</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Heart className="h-4 w-4" />
                      <span>Heart Rate</span>
                    </div>
                    <p className="text-lg font-semibold">{record.vitals.heartRate} bpm</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Droplet className="h-4 w-4" />
                      <span>Blood Pressure</span>
                    </div>
                    <p className="text-lg font-semibold">{record.vitals.bloodPressure}</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Activity className="h-4 w-4" />
                      <span>Oxygen</span>
                    </div>
                    <p className="text-lg font-semibold">{record.vitals.oxygenSaturation}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Diagnosis & Treatment */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-medium">
                  <Stethoscope className="h-4 w-4" />
                  Diagnosis
                </h3>
                <div className="rounded-lg border p-4">
                  <p className="font-medium">{record.diagnosis}</p>
                  {record.symptoms && (
                    <div className="mt-2">
                      <p className="text-sm text-muted-foreground">Symptoms:</p>
                      <p className="text-sm">{record.symptoms}</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-medium">
                  <ClipboardCheck className="h-4 w-4" />
                  Treatment Plan
                </h3>
                <div className="rounded-lg border p-4">
                  <p className="whitespace-pre-line">{record.treatmentPlan}</p>
                  {record.medicine && (
                    <div className="mt-3">
                      <p className="text-sm font-medium">Medication:</p>
                      <div className="mt-1 flex items-center gap-2 rounded bg-muted p-2">
                        <Pill className="h-4 w-4 text-primary" />
                        <span>{record.medicine}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Vaccination Details */}
            {record.type === "Vaccination" && (
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-medium">
                  <Syringe className="h-4 w-4" />
                  Vaccination Details
                </h3>
                <div className="rounded-lg border p-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-sm text-muted-foreground">Vaccine Administered</p>
                      <p className="font-medium">{record.vaccineAdministered}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Route</p>
                      <p className="font-medium">{record.vaccineRoute}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Lot Number</p>
                      <p className="font-medium">{record.vaccineLot}</p>
                    </div>
                    {record.nextVaccine && (
                      <div>
                        <p className="text-sm text-muted-foreground">Next Vaccine</p>
                        <p className="font-medium">
                          {record.nextVaccine.name} - {new Date(record.nextVaccine.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Additional Notes */}
            {record.notes && (
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-medium">
                  <FileText className="h-4 w-4" />
                  Notes
                </h3>
                <div className="rounded-lg border p-4">
                  <p className="whitespace-pre-line text-sm">{record.notes}</p>
                </div>
              </div>
            )}

            {/* Follow-up */}
            {record.followUpDate && (
              <div className="rounded-lg border border-amber-100 bg-amber-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full bg-amber-100 p-1.5">
                    <CalendarCheck className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-amber-800">Follow-up Required</h4>
                    <p className="text-sm text-amber-700">
                      Scheduled for {new Date(record.followUpDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <p className="mt-1 text-xs text-amber-600">
                      Please schedule an appointment for a follow-up visit.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card">
        <div className="flex items-center justify-around py-3">
          <Link href="/citizen/home" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link href="/citizen/records" className="flex flex-col items-center gap-1 text-primary">
            <FileText className="h-5 w-5" />
            <span className="text-xs font-medium">Records</span>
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
