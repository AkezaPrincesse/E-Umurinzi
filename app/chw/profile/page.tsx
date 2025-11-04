"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Users, ArrowLeft, Mail, Phone, MapPin, Edit2, LogOut, Award, Calendar } from "lucide-react"

const chwData = {
  name: "Mukamana Alice",
  id: "CHW-KGL-001",
  email: "mukamana.alice@example.com",
  phone: "+250 788 123 456",
  dateOfBirth: "1985-03-15",
  age: 39,
  gender: "Female",
  address: "Kigali, Gasabo, Remera",
  district: "Kigali",
  sector: "Gasabo",
  cell: "Remera",
  assignedFamilies: 45,
  totalChildren: 120,
  completionRate: 95,
  monthlyVisits: 180,
  joinDate: "2020-06-15",
  status: "Active",
  performance: "Excellent",
}

export default function CHWProfile() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center justify-between">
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
                <div className="text-xs text-muted-foreground">CHW Profile</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Profile Header */}
        <Card className="border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-3xl font-semibold text-primary">
                {chwData.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="text-2xl font-bold">{chwData.name}</div>
                <div className="text-sm text-muted-foreground">ID: {chwData.id}</div>
                <div className="mt-2 flex gap-2">
                  <Badge className="bg-green-500">Active</Badge>
                  <Badge className="bg-blue-500">Excellent Performance</Badge>
                </div>
              </div>
              <Button size="icon" variant="outline">
                <Edit2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Performance Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{chwData.assignedFamilies}</div>
              <div className="text-sm text-muted-foreground">Assigned Families</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{chwData.totalChildren}</div>
              <div className="text-sm text-muted-foreground">Total Children</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{chwData.completionRate}%</div>
              <div className="text-sm text-muted-foreground">Completion Rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{chwData.monthlyVisits}</div>
              <div className="text-sm text-muted-foreground">Monthly Visits</div>
            </CardContent>
          </Card>
        </div>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Date of Birth</span>
                <div className="font-semibold">{chwData.dateOfBirth}</div>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Age</span>
                <div className="font-semibold">{chwData.age} years</div>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Gender</span>
                <div className="font-semibold">{chwData.gender}</div>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Join Date</span>
                <div className="font-semibold">{chwData.joinDate}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="font-medium">{chwData.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Phone</div>
                <div className="font-medium">{chwData.phone}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Address</div>
                <div className="font-medium">{chwData.address}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assignment Area */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Assignment Area</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg bg-muted p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-muted-foreground">District</div>
                  <div className="font-semibold">{chwData.district}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Sector</div>
                  <div className="font-semibold">{chwData.sector}</div>
                </div>
                <div className="col-span-2">
                  <div className="text-xs text-muted-foreground">Cell</div>
                  <div className="font-semibold">{chwData.cell}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Badge */}
        <Card className="border-green-500/20 bg-green-500/5">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Award className="h-5 w-5 text-green-600" />
              Performance Recognition
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-white/50 p-4">
              <div className="mb-2 text-sm text-muted-foreground">Current Status</div>
              <div className="text-2xl font-bold text-green-600">{chwData.performance}</div>
              <p className="mt-2 text-sm text-muted-foreground">
                You are performing excellently with a {chwData.completionRate}% completion rate and {chwData.monthlyVisits} visits this month.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="space-y-2">
          <Button variant="outline" className="w-full">
            Edit Profile
          </Button>
          <Button variant="destructive" className="w-full gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card">
        <div className="flex items-center justify-around py-3">
          <Link href="/chw/dashboard" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Home className="h-5 w-5" />
            <span className="text-xs">Dashboard</span>
          </Link>
          <Link href="/chw/families" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Users className="h-5 w-5" />
            <span className="text-xs">Families</span>
          </Link>
          <Link href="/chw/profile" className="flex flex-col items-center gap-1 text-primary">
            <Users className="h-5 w-5" />
            <span className="text-xs font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
