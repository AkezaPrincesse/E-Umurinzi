"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft, 
  Home, 
  Users, 
  FileText, 
  Shield, 
  Syringe, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  ChevronRight,
  Phone,
  MapPin,
  Mail,
  User,
  Plus,
  FileWarning,
  Bell,
  CreditCard
} from "lucide-react"
import { Progress } from "@/components/ui/progress"

// Mock data - in a real app, this would come from an API
const familyData = {
  id: "F001",
  name: "Mukamana Family",
  address: "KG 123 St, Kigali, Rwanda",
  phone: "+250 78X XXX XXX",
  email: "mukamana.family@example.com",
  members: [
    { 
      id: "M001",
      name: "Mukamana Jeanne",
      role: "Mother",
      age: 32,
      gender: "Female",
      phone: "+250 78X XXX XXX",
      insuranceStatus: "active",
      insuranceExpiry: "2023-12-31",
      lastCheckup: "2023-10-15"
    },
    { 
      id: "M002",
      name: "Niyonshuti Jean",
      role: "Father",
      age: 35,
      gender: "Male",
      phone: "+250 78X XXX XXX",
      insuranceStatus: "active",
      insuranceExpiry: "2023-12-31",
      lastCheckup: "2023-09-20"
    },
    { 
      id: "M003",
      name: "Mukamana Alice",
      role: "Child",
      age: 5,
      gender: "Female",
      insuranceStatus: "active",
      insuranceExpiry: "2023-12-31",
      lastCheckup: "2023-10-15",
      vaccinations: [
        { name: "BCG", status: "completed", date: "2018-01-15" },
        { name: "Polio 1", status: "completed", date: "2018-03-10" },
        { name: "DTP 1", status: "completed", date: "2018-03-10" },
        { name: "Polio 2", status: "completed", date: "2018-05-12" },
        { name: "DTP 2", status: "completed", date: "2018-05-12" },
        { name: "Polio 3", status: "completed", date: "2018-07-08" },
        { name: "DTP 3", status: "completed", date: "2018-07-08" },
        { name: "Measles 1", status: "completed", date: "2018-10-15" },
        { name: "Measles 2", status: "upcoming", dueDate: "2023-10-15" },
        { name: "HPV 1", status: "due", dueDate: "2023-11-01" },
      ]
    },
    { 
      id: "M004",
      name: "Mukamana David",
      role: "Child",
      age: 2,
      gender: "Male",
      insuranceStatus: "active",
      insuranceExpiry: "2023-12-31",
      lastCheckup: "2023-10-10",
      vaccinations: [
        { name: "BCG", status: "completed", date: "2021-05-10" },
        { name: "Polio 1", status: "completed", date: "2021-07-15" },
        { name: "DTP 1", status: "completed", date: "2021-07-15" },
        { name: "Polio 2", status: "completed", date: "2021-09-20" },
        { name: "DTP 2", status: "completed", date: "2021-09-20" },
        { name: "Polio 3", status: "completed", date: "2021-11-25" },
        { name: "DTP 3", status: "completed", date: "2021-11-25" },
        { name: "Measles 1", status: "completed", date: "2022-05-10" },
        { name: "Measles 2", status: "upcoming", dueDate: "2023-11-10" },
      ]
    }
  ],
  lastVisit: "2023-10-15",
  nextVisit: "2023-11-15",
  notes: "Family has good health practices. Remind about upcoming measles vaccination for both children.",
  insurance: {
    status: "active",
    type: "Community-Based Health Insurance (CBHI)",
    number: "CBHI-2023-123456",
    expiry: "2023-12-31",
    coverage: [
      "Outpatient care (90% coverage)",
      "Inpatient care (90% coverage)",
      "Maternal health services",
      "Child health services"
    ]
  }
}

export default function FamilyDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  
  // Calculate vaccination statistics
  const vaccinationStats = {
    total: 0,
    completed: 0,
    upcoming: 0,
    due: 0
  }
  
  familyData.members.forEach(member => {
    if (member.vaccinations) {
      member.vaccinations.forEach(vaccine => {
        vaccinationStats.total++
        if (vaccine.status === "completed") vaccinationStats.completed++
        if (vaccine.status === "upcoming") vaccinationStats.upcoming++
        if (vaccine.status === "due") vaccinationStats.due++
      })
    }
  })
  
  const completionRate = Math.round((vaccinationStats.completed / vaccinationStats.total) * 100) || 0
  
  const handleBack = () => {
    router.push("/chw/dashboard")
  }
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }
  
  const getVaccineStatusBadge = (status: string) => {
    switch(status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case 'upcoming':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Upcoming</Badge>
      case 'due':
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Due</Badge>
      case 'missed':
        return <Badge variant="destructive">Missed</Badge>
      default:
        return <Badge variant="outline">Pending</Badge>
    }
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
              <Users className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-sm font-semibold">Family Details</div>
              <div className="text-xs text-muted-foreground">{familyData.name}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4">
        {/* Family Info Card */}
        <Card className="mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{familyData.name}</CardTitle>
                <CardDescription>Family ID: {familyData.id}</CardDescription>
              </div>
              <Badge variant="outline" className="flex items-center gap-1">
                <Shield className="h-3.5 w-3.5 text-green-500" />
                {familyData.insurance.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{familyData.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a href={`tel:${familyData.phone}`} className="hover:underline">
                  {familyData.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href={`mailto:${familyData.email}`} className="hover:underline">
                  {familyData.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Last visit: {formatDate(familyData.lastVisit)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Next visit: {formatDate(familyData.nextVisit)}</span>
              </div>
              
              {familyData.notes && (
                <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm">
                  <div className="flex items-start gap-2">
                    <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <p className="text-amber-800">{familyData.notes}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="overview" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="members">Members ({familyData.members.length})</TabsTrigger>
            <TabsTrigger value="insurance">Insurance</TabsTrigger>
          </TabsList>
          
          <div className="mt-4">
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              {/* Vaccination Summary */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Vaccination Summary</CardTitle>
                  <CardDescription>
                    {vaccinationStats.completed} of {vaccinationStats.total} vaccines completed
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium">Completion Rate</span>
                        <span className="text-sm font-medium">{completionRate}%</span>
                      </div>
                      <Progress value={completionRate} className="h-2" />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-lg border p-3 text-center">
                        <div className="text-lg font-bold text-green-600">{vaccinationStats.completed}</div>
                        <div className="text-xs text-muted-foreground">Completed</div>
                      </div>
                      <div className="rounded-lg border p-3 text-center">
                        <div className="text-lg font-bold text-amber-500">{vaccinationStats.due}</div>
                        <div className="text-xs text-muted-foreground">Due</div>
                      </div>
                      <div className="rounded-lg border p-3 text-center">
                        <div className="text-lg font-bold text-blue-600">{vaccinationStats.upcoming}</div>
                        <div className="text-xs text-muted-foreground">Upcoming</div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="mb-2 text-sm font-medium">Upcoming Vaccinations</h4>
                      <div className="space-y-2">
                        {familyData.members.flatMap(member => 
                          member.vaccinations
                            ?.filter(v => v.status === 'due' || v.status === 'upcoming')
                            .map((vax, i) => (
                              <div key={`${member.id}-${i}`} className="flex items-center justify-between rounded-lg border p-3">
                                <div>
                                  <p className="font-medium">{vax.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {member.name} • {vax.status === 'due' ? 'Due' : 'Upcoming'} {vax.dueDate ? formatDate(vax.dueDate) : ''}
                                  </p>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                  <Link href={`/chw/families/${familyData.id}/schedule`}>
                                    Schedule
                                  </Link>
                                </Button>
                              </div>
                            ))
                        )}
                        {vaccinationStats.due + vaccinationStats.upcoming === 0 && (
                          <p className="text-center text-sm text-muted-foreground">
                            No upcoming vaccinations scheduled
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Recent Visits */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Visits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">Routine Check-up</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate('2023-10-15')} • Dr. Uwera
                          </p>
                          <p className="mt-2 text-sm">
                            Routine health check for the family. All members in good health.
                          </p>
                        </div>
                        <Badge variant="outline" className="self-start">
                          Completed
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="rounded-lg border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">Vaccination</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate('2023-09-10')} • Nurse Mukamana
                          </p>
                          <p className="mt-2 text-sm">
                            Alice received Measles 1 vaccine. No adverse reactions reported.
                          </p>
                        </div>
                        <Badge variant="outline" className="self-start">
                          Completed
                        </Badge>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full">
                      View All Visits
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Members Tab */}
            <TabsContent value="members" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Family Members</h3>
                <Button size="sm" variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Member
                </Button>
              </div>
              
              <div className="space-y-3">
                {familyData.members.map((member) => (
                  <Card key={member.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex items-center p-4">
                        <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                          {member.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{member.name}</h4>
                            <Badge variant="outline">{member.role}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {member.age} years • {member.gender}
                          </p>
                          <div className="mt-1 flex items-center gap-2 text-xs">
                            <Shield className="h-3 w-3 text-green-500" />
                            <span>Insurance: {member.insuranceStatus}</span>
                            {member.insuranceExpiry && (
                              <span className="text-muted-foreground">
                                (Expires {new Date(member.insuranceExpiry).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })})
                              </span>
                            )}
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/chw/families/${familyData.id}/members/${member.id}`}>
                            <ChevronRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                      
                      {member.vaccinations && (
                        <div className="border-t bg-muted/50 p-4">
                          <div className="mb-2 flex items-center justify-between">
                            <h5 className="text-sm font-medium">Vaccinations</h5>
                            <span className="text-xs text-muted-foreground">
                              {member.vaccinations.filter(v => v.status === 'completed').length} / {member.vaccinations.length} completed
                            </span>
                          </div>
                          <div className="space-y-2">
                            {member.vaccinations
                              .filter(v => v.status !== 'completed')
                              .slice(0, 2)
                              .map((vax, i) => (
                                <div key={i} className="flex items-center justify-between text-sm">
                                  <span>{vax.name}</span>
                                  <div className="flex items-center gap-2">
                                    {vax.dueDate && (
                                      <span className="text-xs text-muted-foreground">
                                        {vax.status === 'due' ? 'Due ' : 'Due '}
                                        {new Date(vax.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                      </span>
                                    )}
                                    {getVaccineStatusBadge(vax.status)}
                                  </div>
                                </div>
                              ))}
                            {member.vaccinations.filter(v => v.status !== 'completed').length > 2 && (
                              <Button variant="link" className="h-auto p-0 text-xs" asChild>
                                <Link href={`/chw/families/${familyData.id}/members/${member.id}#vaccinations`}>
                                  +{member.vaccinations.filter(v => v.status !== 'completed').length - 2} more
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            {/* Insurance Tab */}
            <TabsContent value="insurance" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Insurance Coverage</CardTitle>
                      <CardDescription>
                        {familyData.insurance.type}
                      </CardDescription>
                    </div>
                    <Badge variant={familyData.insurance.status === 'active' ? 'default' : 'destructive'}>
                      {familyData.insurance.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Policy Number</p>
                        <p className="font-medium">{familyData.insurance.number}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Expiry Date</p>
                        <p className="font-medium">
                          {new Date(familyData.insurance.expiry).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="mb-2 text-sm font-medium">Coverage Includes</h4>
                      <ul className="space-y-2">
                        {familyData.insurance.coverage.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="pt-2">
                      <Button className="w-full">
                        <CreditCard className="mr-2 h-4 w-4" />
                        Renew Insurance
                      </Button>
                      <Button variant="outline" className="mt-2 w-full">
                        <FileText className="mr-2 h-4 w-4" />
                        Download Insurance Card
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Covered Members</CardTitle>
                  <CardDescription>
                    {familyData.members.length} family members covered
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {familyData.members.map((member) => (
                      <div key={member.id} className="flex items-center justify-between rounded-lg border p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                            {member.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {member.role} • {member.age} years
                            </p>
                          </div>
                        </div>
                        <Badge variant={member.insuranceStatus === 'active' ? 'default' : 'outline'}>
                          {member.insuranceStatus}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card">
        <div className="flex items-center justify-between p-3">
          <Button variant="outline" className="w-full mr-2" onClick={() => {}}>
            <Phone className="mr-2 h-4 w-4" />
            Call Family
          </Button>
          <Button className="w-full ml-2" onClick={() => {}}>
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Visit
          </Button>
        </div>
      </nav>
    </div>
  )
}
