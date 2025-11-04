import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Heart, ArrowLeft, MapPin, Phone, CheckCircle, AlertCircle, Clock, MessageSquare } from "lucide-react"

const familyData = {
  id: "F001",
  name: "Mukamana Family",
  address: "Kigali, Gasabo, Remera",
  phone: "+250 788 123 456",
  children: [
    {
      name: "Uwase Marie",
      age: 2,
      healthId: "RW001234",
      vaccinations: [
        { name: "BCG", status: "completed" },
        { name: "Polio 1", status: "completed" },
        { name: "DTP 1", status: "completed" },
        { name: "Polio 2", status: "completed" },
        { name: "DTP 2", status: "completed" },
        { name: "Polio 3", status: "missed" },
        { name: "DTP 3", status: "upcoming" },
      ],
      completionRate: 71,
    },
    {
      name: "Mugisha Jean",
      age: 5,
      healthId: "RW001235",
      vaccinations: [
        { name: "BCG", status: "completed" },
        { name: "Polio 1", status: "completed" },
        { name: "DTP 1", status: "completed" },
        { name: "Polio 2", status: "completed" },
        { name: "DTP 2", status: "completed" },
        { name: "Polio 3", status: "completed" },
        { name: "DTP 3", status: "completed" },
        { name: "Measles", status: "missed" },
      ],
      completionRate: 88,
    },
  ],
  notes: [
    { date: "2025-10-20", note: "Family visited. Mother informed about missed Polio 3 for Uwase." },
    { date: "2025-09-15", note: "Scheduled follow-up for next month." },
  ],
}

export default function FamilyDetails() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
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
              <div className="text-xs text-muted-foreground">Family Details</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Family Info */}
        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div>
                <div className="text-lg font-semibold">{familyData.name}</div>
                <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {familyData.address}
                </div>
                <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {familyData.phone}
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 gap-1">
                  <Phone className="h-4 w-4" />
                  Call Family
                </Button>
                <Button size="sm" variant="outline" className="flex-1 gap-1 bg-transparent">
                  <MessageSquare className="h-4 w-4" />
                  Send SMS
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Children List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Children ({familyData.children.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {familyData.children.map((child, index) => (
              <div key={index} className="rounded-lg border border-border p-4">
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{child.name}</div>
                    <div className="text-sm text-muted-foreground">
                      Age: {child.age} years • ID: {child.healthId}
                    </div>
                  </div>
                  <Badge variant={child.completionRate >= 80 ? "default" : "destructive"}>
                    {child.completionRate}%
                  </Badge>
                </div>

                <div className="mb-2 text-sm font-medium">Vaccination Status:</div>
                <div className="space-y-2">
                  {child.vaccinations.map((vaccine, vIndex) => (
                    <div key={vIndex} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {vaccine.status === "completed" ? (
                          <CheckCircle className="h-4 w-4 text-primary" />
                        ) : vaccine.status === "missed" ? (
                          <AlertCircle className="h-4 w-4 text-destructive" />
                        ) : (
                          <Clock className="h-4 w-4 text-secondary" />
                        )}
                        <span>{vaccine.name}</span>
                      </div>
                      <Badge
                        variant={
                          vaccine.status === "completed"
                            ? "default"
                            : vaccine.status === "missed"
                              ? "destructive"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {vaccine.status === "completed" ? "Done" : vaccine.status === "missed" ? "Missed" : "Upcoming"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Visit Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Visit Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {familyData.notes.map((note, index) => (
              <div key={index} className="rounded-lg border border-border p-3">
                <div className="mb-1 text-xs text-muted-foreground">{note.date}</div>
                <div className="text-sm">{note.note}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Add Note */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add Visit Note</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea placeholder="Enter visit notes, observations, or follow-up actions..." rows={4} />
            <Button className="w-full">Save Note</Button>
          </CardContent>
        </Card>

        {/* Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <CheckCircle className="h-4 w-4" />
              Mark Visit Complete
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <AlertCircle className="h-4 w-4" />
              Report Issue
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <MessageSquare className="h-4 w-4" />
              Send Reminder
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
