"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Calendar, User, ArrowLeft, Mail, Phone, MapPin, Edit2, LogOut } from "lucide-react"

const profileData = {
  name: "Uwase Marie",
  patientId: "RW001234",
  email: "uwase.marie@example.com",
  phone: "+250 788 123 456",
  dateOfBirth: "2023-11-05",
  age: 2,
  gender: "Female",
  address: "Kigali, Gasabo, Remera",
  bloodType: "O+",
  emergencyContact: {
    name: "Mukamana Jean",
    relationship: "Mother",
    phone: "+250 788 654 321",
  },
  insuranceStatus: "Active",
  insuranceProvider: "Rwanda Social Security Board",
}

export default function CitizenProfile() {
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
                <div className="text-xs text-muted-foreground">Profile</div>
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
                {profileData.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="text-2xl font-bold">{profileData.name}</div>
                <div className="text-sm text-muted-foreground">ID: {profileData.patientId}</div>
                <Badge className="mt-2 bg-green-500">Active Profile</Badge>
              </div>
              <Button size="icon" variant="outline">
                <Edit2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Date of Birth</span>
                <div className="font-semibold">{profileData.dateOfBirth}</div>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Age</span>
                <div className="font-semibold">{profileData.age} years</div>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Gender</span>
                <div className="font-semibold">{profileData.gender}</div>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <span className="text-xs text-muted-foreground">Blood Type</span>
                <div className="font-semibold">{profileData.bloodType}</div>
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
                <div className="font-medium">{profileData.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Phone</div>
                <div className="font-medium">{profileData.phone}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Address</div>
                <div className="font-medium">{profileData.address}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Emergency Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg bg-muted p-4">
              <div className="mb-2 font-semibold">{profileData.emergencyContact.name}</div>
              <div className="space-y-1 text-sm">
                <div className="text-muted-foreground">
                  <span className="font-medium">Relationship:</span> {profileData.emergencyContact.relationship}
                </div>
                <div className="text-muted-foreground">
                  <span className="font-medium">Phone:</span> {profileData.emergencyContact.phone}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Insurance Information */}
        <Card className="border-green-500/20 bg-green-500/5">
          <CardHeader>
            <CardTitle className="text-lg">Insurance Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-white/50 p-4">
              <div>
                <div className="text-sm text-muted-foreground">Status</div>
                <div className="font-semibold">{profileData.insuranceStatus}</div>
              </div>
              <Badge className="bg-green-500">Active</Badge>
            </div>
            <div className="rounded-lg bg-white/50 p-4">
              <div className="text-sm text-muted-foreground">Provider</div>
              <div className="font-semibold">{profileData.insuranceProvider}</div>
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
          <Link href="/citizen/home" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link href="/citizen/appointments" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Calendar className="h-5 w-5" />
            <span className="text-xs">Appointments</span>
          </Link>
          <Link href="/citizen/profile" className="flex flex-col items-center gap-1 text-primary">
            <User className="h-5 w-5" />
            <span className="text-xs font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
