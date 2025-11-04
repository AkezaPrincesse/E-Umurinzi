"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Heart, Users, Activity, CheckCircle } from "lucide-react"

export default function RegisterNewborn() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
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
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Users className="h-5 w-5" />
              Medical Records
            </Link>
            <Link
              href="/hospital/register-newborn"
              className="flex items-center gap-3 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
            >
              <Users className="h-5 w-5" />
              Register Newborn
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardHeader>
                <CardTitle>Register Newborn Baby</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Complete this form immediately after birth to register the baby in the national health system
                </p>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Registration Successful!</h3>
                    <p className="text-muted-foreground">The newborn has been registered in the e-Umurinzi system.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Baby Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Baby Information</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input id="firstName" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="gender">Gender *</Label>
                          <select
                            id="gender"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            required
                          >
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dob">Date of Birth *</Label>
                          <Input id="dob" type="date" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="timeOfBirth">Time of Birth</Label>
                          <Input id="timeOfBirth" type="time" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="weight">Birth Weight (kg) *</Label>
                          <Input id="weight" type="number" step="0.1" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bloodType">Blood Type</Label>
                          <select
                            id="bloodType"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          >
                            <option value="">Select blood type</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Mother Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Mother Information</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="motherName">Full Name *</Label>
                          <Input id="motherName" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="motherID">National ID *</Label>
                          <Input id="motherID" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="motherPhone">Phone Number *</Label>
                          <Input id="motherPhone" type="tel" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="motherAge">Age</Label>
                          <Input id="motherAge" type="number" />
                        </div>
                      </div>
                    </div>

                    {/* Father Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Father Information</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="fatherName">Full Name</Label>
                          <Input id="fatherName" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fatherID">National ID</Label>
                          <Input id="fatherID" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fatherPhone">Phone Number</Label>
                          <Input id="fatherPhone" type="tel" />
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Address Information</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="province">Province *</Label>
                          <Input id="province" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="district">District *</Label>
                          <Input id="district" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sector">Sector *</Label>
                          <Input id="sector" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cell">Cell *</Label>
                          <Input id="cell" required />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="village">Village *</Label>
                          <Input id="village" required />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button type="submit" className="flex-1">
                        Register Newborn
                      </Button>
                      <Button type="button" variant="outline" onClick={() => window.history.back()}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
