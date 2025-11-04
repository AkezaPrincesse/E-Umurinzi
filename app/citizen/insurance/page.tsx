"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Home, 
  FileText, 
  User, 
  ArrowLeft, 
  ShieldCheck, 
  CreditCard, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Plus,
  ChevronRight,
  FileWarning
} from "lucide-react"

// Mock data - in a real app, this would come from an API
const insuranceData = {
  status: "active",
  plan: "Community-Based Health Insurance (CBHI) - Family Plan",
  policyNumber: "CBHI-2023-123456",
  startDate: "2023-01-01",
  endDate: "2023-12-31",
  daysRemaining: 32,
  coverage: [
    { name: "Outpatient Care", covered: true, details: "Up to 90% coverage" },
    { name: "Inpatient Care", covered: true, details: "Up to 90% coverage" },
    { name: "Maternal Health", covered: true, details: "Full coverage" },
    { name: "Child Health", covered: true, details: "Full coverage" },
    { name: "Dental Care", covered: false, details: "Not covered" },
    { name: "Optical Care", covered: false, details: "Not covered" },
  ],
  familyMembers: [
    { name: "Uwase Marie", status: "active", id: "M001" },
    { name: "Niyonshuti Jean", status: "active", id: "M002" },
    { name: "Uwase Alice", status: "active", id: "M003" },
  ],
  paymentHistory: [
    { date: "2023-01-15", amount: 3000, status: "paid", period: "2023" },
    { date: "2022-01-10", amount: 3000, status: "paid", period: "2022" },
    { date: "2021-01-05", amount: 2000, status: "paid", period: "2021" },
  ]
}

const paymentPlans = [
  {
    id: "cbhi_standard",
    name: "CBHI Standard",
    price: 3000,
    period: "year",
    features: [
      "Outpatient care (90% coverage)",
      "Inpatient care (90% coverage)",
      "Maternal health services",
      "Child health services",
      "Chronic disease management"
    ]
  },
  {
    id: "cbhi_plus",
    name: "CBHI Plus",
    price: 5000,
    period: "year",
    features: [
      "All Standard benefits",
      "Dental care (50% coverage)",
      "Optical care (50% coverage)",
      "Laboratory tests (90% coverage)",
      "Priority access to specialists"
    ],
    popular: true
  }
]

export default function InsurancePage() {
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  
  const daysUntilRenewal = insuranceData.daysRemaining
  const renewalDate = new Date(insuranceData.endDate).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
  
  const progressValue = Math.min(100 - (daysUntilRenewal / 365) * 100, 100)
  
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
              <ShieldCheck className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-sm font-semibold">Insurance</div>
              <div className="text-xs text-muted-foreground">Manage your health coverage</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Insurance Status */}
        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Current Plan</CardTitle>
                <CardDescription>{insuranceData.plan}</CardDescription>
              </div>
              <Badge variant={insuranceData.status === 'active' ? 'default' : 'destructive'}>
                {insuranceData.status.toUpperCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Policy Number</p>
                  <p className="font-medium">{insuranceData.policyNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Coverage Period</p>
                  <p className="font-medium">
                    {new Date(insuranceData.startDate).getFullYear()} - {new Date(insuranceData.endDate).getFullYear()}
                  </p>
                </div>
              </div>
              
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-medium">Renewal in {daysUntilRenewal} days</p>
                  <p className="text-sm text-muted-foreground">{renewalDate}</p>
                </div>
                <Progress value={progressValue} className="h-2" />
              </div>
              
              <div className="rounded-lg bg-muted p-3">
                <p className="text-sm font-medium">Covered Family Members</p>
                <div className="mt-2 space-y-2">
                  {insuranceData.familyMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <span className="text-sm">{member.name}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {member.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" size="sm" asChild>
              <Link href="/citizen/insurance/add-member">
                <Plus className="mr-2 h-4 w-4" />
                Add Member
              </Link>
            </Button>
            <Button size="sm" onClick={() => setShowPaymentModal(true)}>
              <CreditCard className="mr-2 h-4 w-4" />
              Renew Now
            </Button>
          </CardFooter>
        </Card>

        {/* Coverage Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Coverage Details</CardTitle>
            <CardDescription>What your plan includes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {insuranceData.coverage.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                {item.covered ? (
                  <CheckCircle className="h-5 w-5 shrink-0 text-green-500" />
                ) : (
                  <FileWarning className="h-5 w-5 shrink-0 text-amber-500" />
                )}
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.details}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Payment History</CardTitle>
            <CardDescription>Your insurance payment records</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insuranceData.paymentHistory.map((payment, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Premium Payment - {payment.period}</p>
                      <p className="text-sm text-muted-foreground">
                        Paid on {new Date(payment.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{payment.amount.toLocaleString()} RWF</p>
                    <Badge 
                      variant={payment.status === 'paid' ? 'default' : 'outline'}
                      className="text-xs"
                    >
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-lg">Need Help?</CardTitle>
            <CardDescription>We're here to assist you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-between">
              <span>File a Claim</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="w-full justify-between">
              <span>Contact Support</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="w-full justify-between">
              <span>Download Insurance Card</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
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
          <Link href="/citizen/records" className="flex flex-col items-center gap-1 text-muted-foreground">
            <FileText className="h-5 w-5" />
            <span className="text-xs">Records</span>
          </Link>
          <Link href="/citizen/insurance" className="flex flex-col items-center gap-1 text-primary">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-xs font-medium">Insurance</span>
          </Link>
          <Link href="/citizen/profile" className="flex flex-col items-center gap-1 text-muted-foreground">
            <User className="h-5 w-5" />
            <span className="text-xs">Profile</span>
          </Link>
        </div>
      </nav>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-background p-6 shadow-lg">
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Renew Your Insurance</h3>
              <p className="text-sm text-muted-foreground">
                Select a plan to continue with your renewal
              </p>
            </div>
            
            <div className="space-y-4">
              {paymentPlans.map((plan) => (
                <div 
                  key={plan.id}
                  className={`relative cursor-pointer rounded-lg border p-4 transition-colors ${selectedPlan === plan.id ? 'border-primary ring-2 ring-primary/20' : 'hover:border-primary/50'}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-2 right-4 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                      Popular
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{plan.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {plan.price.toLocaleString()} RWF / {plan.period}
                      </p>
                    </div>
                    {selectedPlan === plan.id && (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <ul className="mt-3 space-y-1 text-sm">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 shrink-0 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex justify-end gap-3">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowPaymentModal(false)
                  setSelectedPlan(null)
                }}
              >
                Cancel
              </Button>
              <Button disabled={!selectedPlan}>
                <CreditCard className="mr-2 h-4 w-4" />
                Pay Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
