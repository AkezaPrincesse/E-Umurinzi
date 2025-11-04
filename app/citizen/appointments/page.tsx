"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Calendar, User, ArrowLeft, Clock, MapPin, AlertCircle } from "lucide-react"

const appointments = [
  {
    id: 1,
    type: "Vaccination",
    vaccine: "DTP 3",
    date: "2025-11-15",
    time: "10:00 AM",
    facility: "Kigali University Hospital",
    address: "Kigali, Rwanda",
    status: "upcoming",
  },
  {
    id: 2,
    type: "Check-up",
    description: "Routine health check-up",
    date: "2025-12-05",
    time: "02:00 PM",
    facility: "Kigali Health Center",
    address: "Kigali, Rwanda",
    status: "upcoming",
  },
  {
    id: 3,
    type: "Vaccination",
    vaccine: "Measles",
    date: "2025-10-10",
    time: "09:30 AM",
    facility: "Kigali University Hospital",
    address: "Kigali, Rwanda",
    status: "completed",
  },
]

export default function CitizenAppointments() {
  const upcomingCount = appointments.filter((a) => a.status === "upcoming").length

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/citizen/home">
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
                <div className="text-xs text-muted-foreground">Appointments</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Stats */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{upcomingCount}</div>
                <div className="text-sm text-muted-foreground">Upcoming Appointments</div>
              </div>
              <Calendar className="h-8 w-8 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
            <p className="text-xs text-muted-foreground">Your scheduled health visits</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {appointments
              .filter((a) => a.status === "upcoming")
              .map((appointment) => (
                <div key={appointment.id} className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{appointment.type}</div>
                      {appointment.vaccine && <div className="text-sm text-muted-foreground">{appointment.vaccine} Vaccine</div>}
                      {appointment.description && <div className="text-sm text-muted-foreground">{appointment.description}</div>}
                    </div>
                    <Badge className="bg-primary">Upcoming</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.date}</span>
                      <Clock className="ml-2 h-4 w-4 text-muted-foreground" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{appointment.facility}</div>
                        <div className="text-xs text-muted-foreground">{appointment.address}</div>
                      </div>
                    </div>
                  </div>
                  <Button className="mt-3 w-full" size="sm">
                    Confirm Appointment
                  </Button>
                </div>
              ))}
          </CardContent>
        </Card>

        {/* Past Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Past Appointments</CardTitle>
            <p className="text-xs text-muted-foreground">Your completed health visits</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {appointments
              .filter((a) => a.status === "completed")
              .map((appointment) => (
                <div key={appointment.id} className="rounded-lg border border-border p-4 opacity-75">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{appointment.type}</div>
                      {appointment.vaccine && <div className="text-sm text-muted-foreground">{appointment.vaccine} Vaccine</div>}
                    </div>
                    <Badge variant="outline">Completed</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.date}</span>
                      <Clock className="ml-2 h-4 w-4 text-muted-foreground" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{appointment.facility}</div>
                        <div className="text-xs text-muted-foreground">{appointment.address}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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
          <Link href="/citizen/appointments" className="flex flex-col items-center gap-1 text-primary">
            <Calendar className="h-5 w-5" />
            <span className="text-xs font-medium">Appointments</span>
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
