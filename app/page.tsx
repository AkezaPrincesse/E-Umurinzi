"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, Shield, Users, BarChart3, Syringe, Heart, CheckCircle } from "lucide-react"

export default function LandingPage() {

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
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">
              Features
            </Link>
            <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground">
              About
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-32 lg:py-40">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl">
              Digital Health Platform for Rwanda's Future
            </h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
              Transforming healthcare delivery through digitized vaccination tracking, centralized medical records,
              and real-time community health worker coordination.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row justify-center">
            <Link href="/signin">
              <Button size="lg" className="gap-2">
                <Activity className="h-5 w-5" />
                Get Started
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border bg-gradient-to-b from-background to-muted/20 py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center space-y-4">
            <h2 className="text-4xl font-bold">Platform Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Comprehensive digital health solutions designed for Rwanda's healthcare ecosystem, enabling seamless coordination between citizens, community health workers, hospitals, and government agencies</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Syringe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Vaccination Tracker</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Automated scheduling, SMS reminders, and real-time tracking to reduce vaccination dropouts.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <Activity className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Electronic Health Records</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Centralized digital health profiles accessible by authorized healthcare providers.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">CHW Coordination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Mobile tools for community health workers to manage families and update records in real-time.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10">
                  <BarChart3 className="h-6 w-6 text-chart-2" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Analytics Dashboard</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Real-time insights on vaccination coverage, insurance penetration, and regional health metrics.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
                  <Shield className="h-6 w-6 text-chart-3" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Insurance Tracking</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Identify uninsured citizens and facilitate enrollment drives for universal coverage.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-chart-4/10">
                  <Heart className="h-6 w-6 text-chart-4" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Secure & Compliant</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Full compliance with Rwanda's Data Protection and Privacy Law with 99.5% uptime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">About e-Umurinzi</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                e-Umurinzi is Rwanda's integrated digital health platform designed to revolutionize healthcare delivery through digitization, data-driven insights, and community engagement. Our mission is to ensure every Rwandan has access to quality healthcare through seamless coordination and real-time information sharing.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Centralized Health Records</h3>
                    <p className="text-sm text-muted-foreground">All medical history in one secure, accessible place</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Real-Time Vaccination Tracking</h3>
                    <p className="text-sm text-muted-foreground">Automated reminders and coverage monitoring</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Community Health Worker Coordination</h3>
                    <p className="text-sm text-muted-foreground">Mobile tools for field-based health workers</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">30+</div>
                    <p className="text-muted-foreground">Districts Covered</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">500K+</div>
                    <p className="text-muted-foreground">Citizens Registered</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">95%</div>
                    <p className="text-muted-foreground">Vaccination Coverage Target</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center space-y-4">
            <h2 className="text-4xl font-bold">Key Benefits</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">How e-Umurinzi transforms healthcare delivery</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <CheckCircle className="h-6 w-6 text-success" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Improved Vaccination Coverage</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Automated tracking and SMS reminders reduce vaccination dropouts and improve immunization rates across all districts.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <Users className="h-6 w-6 text-success" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Enhanced CHW Efficiency</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Mobile tools empower community health workers with real-time data, reducing administrative burden and improving field effectiveness.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <BarChart3 className="h-6 w-6 text-success" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Data-Driven Decisions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Real-time analytics enable government officials to make informed policy decisions and allocate resources effectively.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <Shield className="h-6 w-6 text-success" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Universal Health Coverage</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Insurance tracking identifies uninsured citizens and facilitates enrollment in national health insurance schemes.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <Heart className="h-6 w-6 text-success" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Better Patient Outcomes</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Centralized medical records enable healthcare providers to deliver personalized, evidence-based care.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                  <Activity className="h-6 w-6 text-success" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Reduced Healthcare Costs</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Preventive care focus and efficient resource allocation reduce overall healthcare expenditure.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-semibold">e-Umurinzi</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 e-Umurinzi Health Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
