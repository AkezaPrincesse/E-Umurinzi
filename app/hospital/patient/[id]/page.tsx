import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, ArrowLeft, CheckCircle, Clock, AlertCircle } from "lucide-react"

const vaccinations = [
  { name: "BCG", date: "2023-11-05", status: "completed", nextDue: null },
  { name: "Polio 1", date: "2023-12-10", status: "completed", nextDue: null },
  { name: "DTP 1", date: "2023-12-10", status: "completed", nextDue: null },
  { name: "Polio 2", date: "2024-01-15", status: "completed", nextDue: null },
  { name: "DTP 2", date: "2024-01-15", status: "completed", nextDue: null },
  { name: "Polio 3", date: null, status: "missed", nextDue: "2024-02-20" },
  { name: "DTP 3", date: null, status: "upcoming", nextDue: "2025-11-15" },
  { name: "Measles", date: null, status: "upcoming", nextDue: "2025-12-05" },
]

const treatments = [
  { date: "2025-10-15", condition: "Routine Checkup", doctor: "Dr. Mukamana", notes: "Healthy development" },
  { date: "2025-08-20", condition: "Fever", doctor: "Dr. Habimana", notes: "Prescribed paracetamol" },
  { date: "2025-06-10", condition: "Routine Checkup", doctor: "Dr. Mukamana", notes: "All vitals normal" },
]

const prescriptions = [
  { date: "2025-08-20", medication: "Paracetamol", dosage: "5ml every 6 hours", duration: "3 days" },
  { date: "2025-03-15", medication: "Vitamin D", dosage: "1 drop daily", duration: "Ongoing" },
]

export default function PatientRecord() {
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

      <main className="container mx-auto p-6">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Back Button */}
          <Link href="/hospital/dashboard">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>

          {/* Patient Info Card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-3xl font-semibold text-primary">
                    U
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">Uwase Marie</h1>
                    <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Health ID: RW001234</span>
                      <span>•</span>
                      <span>Age: 2 years</span>
                      <span>•</span>
                      <span>DOB: 05 Nov 2023</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="default">Insurance Active</Badge>
                      <Badge variant="secondary">1 Missed Vaccine</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">Edit Record</Button>
                  <Button>Add Visit</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs for Medical Records */}
          <Tabs defaultValue="vaccinations" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="vaccinations">Vaccinations</TabsTrigger>
              <TabsTrigger value="treatments">Treatments</TabsTrigger>
              <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
            </TabsList>

            <TabsContent value="vaccinations" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Vaccination History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vaccinations.map((vaccine, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${
                              vaccine.status === "completed"
                                ? "bg-primary/10"
                                : vaccine.status === "missed"
                                  ? "bg-destructive/10"
                                  : "bg-secondary/10"
                            }`}
                          >
                            {vaccine.status === "completed" ? (
                              <CheckCircle className="h-5 w-5 text-primary" />
                            ) : vaccine.status === "missed" ? (
                              <AlertCircle className="h-5 w-5 text-destructive" />
                            ) : (
                              <Clock className="h-5 w-5 text-secondary" />
                            )}
                          </div>
                          <div>
                            <div className="font-medium">{vaccine.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {vaccine.status === "completed"
                                ? `Administered: ${vaccine.date}`
                                : vaccine.status === "missed"
                                  ? `Missed - Was due: ${vaccine.nextDue}`
                                  : `Upcoming - Due: ${vaccine.nextDue}`}
                            </div>
                          </div>
                        </div>
                        <Badge
                          variant={
                            vaccine.status === "completed"
                              ? "default"
                              : vaccine.status === "missed"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {vaccine.status === "completed"
                            ? "Completed"
                            : vaccine.status === "missed"
                              ? "Missed"
                              : "Upcoming"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="treatments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Treatment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {treatments.map((treatment, index) => (
                      <div key={index} className="rounded-lg border border-border p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="font-medium">{treatment.condition}</div>
                          <div className="text-sm text-muted-foreground">{treatment.date}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div>Doctor: {treatment.doctor}</div>
                          <div className="mt-1">Notes: {treatment.notes}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prescriptions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Prescription History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {prescriptions.map((prescription, index) => (
                      <div key={index} className="rounded-lg border border-border p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="font-medium">{prescription.medication}</div>
                          <div className="text-sm text-muted-foreground">{prescription.date}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div>Dosage: {prescription.dosage}</div>
                          <div>Duration: {prescription.duration}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
