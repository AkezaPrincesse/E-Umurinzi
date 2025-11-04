"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft, 
  FileText, 
  User, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Stethoscope,
  Syringe,
  FileWarning,
  ClipboardCheck,
  FileCheck,
  CalendarCheck,
  Thermometer,
  Heart,
  Droplet,
  Activity,
  Pill,
  ChevronRight,
  Download,
  Printer,
  Share2,
  MessageSquare,
  Upload,
  MoreVertical,
  Shield,
  Plus
} from "lucide-react"

// Mock data - in a real app, this would be fetched from an API
const recordData = {
  id: "REC-2023-001234",
  patient: {
    id: "PAT-001",
    name: "Uwase Marie",
    age: 32,
    gender: "Female",
    phone: "+250 78X XXX XXX",
    address: "KG 123 St, Kigali, Rwanda",
    bloodType: "A+",
    allergies: ["Penicillin", "Sulfa drugs"],
    conditions: ["Hypertension", "Asthma"],
    insurance: {
      provider: "RSSB - CBHI",
      number: "CBHI-2023-123456",
      status: "active"
    }
  },
  visit: {
    date: "2023-10-15T09:30:00",
    type: "Outpatient",
    department: "General Medicine",
    doctor: "Dr. Uwera Jean",
    doctorId: "DOC-001",
    status: "Completed",
    reason: "Routine check-up and follow-up for hypertension",
    notes: "Patient reports feeling better with current medication. No new complaints.",
    followUp: {
      required: true,
      date: "2023-11-15",
      reason: "Hypertension follow-up and medication review"
    }
  },
  vitals: {
    bloodPressure: "120/80",
    heartRate: 72,
    temperature: 36.8,
    oxygenSaturation: 98,
    respiratoryRate: 16,
    height: 165,
    weight: 65,
    bmi: 23.9,
    recordedAt: "2023-10-15T09:45:00",
    recordedBy: "Nurse Mukamana"
  },
  diagnosis: {
    primary: {
      code: "I10",
      description: "Essential (primary) hypertension",
      type: "Primary"
    },
    secondary: [
      {
        code: "J45.909",
        description: "Asthma, uncomplicated",
        type: "Chronic"
      }
    ],
    notes: "Hypertension well-controlled with current medication. Asthma is stable."
  },
  treatment: {
    medications: [
      {
        id: "MED-001",
        name: "Amlodipine",
        dosage: "5 mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take in the morning with food",
        prescribedBy: "Dr. Uwera Jean",
        prescribedOn: "2023-10-15",
        refills: 2
      },
      {
        id: "MED-002",
        name: "Salbutamol Inhaler",
        dosage: "100 mcg/dose",
        frequency: "As needed for wheezing",
        duration: "90 days",
        instructions: "Use 1-2 puffs every 4-6 hours as needed for shortness of breath",
        prescribedBy: "Dr. Uwera Jean",
        prescribedOn: "2023-10-15",
        refills: 1
      }
    ],
    procedures: [
      {
        id: "PROC-001",
        name: "Blood Pressure Measurement",
        date: "2023-10-15",
        notes: "Blood pressure within normal range"
      },
      {
        id: "PROC-002",
        name: "Physical Examination",
        date: "2023-10-15",
        notes: "General appearance: Well-nourished, no acute distress. Lungs: Clear to auscultation bilaterally. Heart: Regular rate and rhythm. Extremities: No edema."
      }
    ],
    recommendations: [
      "Continue current medication regimen",
      "Maintain low-sodium diet",
      "Exercise for at least 30 minutes daily",
      "Follow up in 1 month or sooner if symptoms worsen"
    ]
  },
  labResults: [
    {
      id: "LAB-001",
      testName: "Complete Blood Count (CBC)",
      orderedDate: "2023-10-10",
      resultDate: "2023-10-12",
      status: "Completed",
      results: {
        "White Blood Cells (WBC)": "6.5 x10^3/μL",
        "Red Blood Cells (RBC)": "4.2 x10^6/μL",
        "Hemoglobin": "13.5 g/dL",
        "Hematocrit": "40%",
        "Platelets": "250 x10^3/μL"
      },
      notes: "All values within normal range"
    },
    {
      id: "LAB-002",
      testName: "Basic Metabolic Panel",
      orderedDate: "2023-10-10",
      resultDate: "2023-10-12",
      status: "Completed",
      results: {
        "Glucose": "95 mg/dL",
        "Calcium": "9.2 mg/dL",
        "Sodium": "140 mEq/L",
        "Potassium": "4.0 mEq/L",
        "CO2": "26 mEq/L",
        "Chloride": "100 mEq/L",
        "BUN": "12 mg/dL",
        "Creatinine": "0.8 mg/dL"
      },
      notes: "All values within normal range"
    }
  ],
  imaging: [
    {
      id: "IMG-001",
      type: "Chest X-Ray",
      date: "2023-10-10",
      status: "Completed",
      findings: "No active cardiopulmonary disease. Lungs are clear. Heart size is normal. No pleural effusion or pneumothorax.",
      impression: "Normal chest x-ray",
      radiologist: "Dr. Niyonkuru Pierre",
      reportLink: "/reports/chest-xray-001"
    }
  ],
  vaccinations: [
    {
      id: "VAX-001",
      name: "Influenza (Flu)",
      date: "2023-10-15",
      status: "Administered",
      lotNumber: "FLU2023-123",
      administeredBy: "Nurse Mukamana",
      nextDose: "2024-10-15",
      notes: "No adverse reactions reported"
    },
    {
      id: "VAX-002",
      name: "Tetanus, Diphtheria, Pertussis (Tdap)",
      date: "2021-05-10",
      status: "Completed",
      lotNumber: "TDAP2021-456",
      administeredBy: "Dr. Uwera Jean",
      nextDose: "2026-05-10"
    }
  ],
  documents: [
    {
      id: "DOC-001",
      name: "Consent Form - Treatment",
      type: "Consent Form",
      date: "2023-10-15",
      uploadedBy: "Dr. Uwera Jean",
      fileUrl: "/documents/consent-001.pdf"
    },
    {
      id: "DOC-002",
      name: "Insurance Authorization",
      type: "Insurance",
      date: "2023-10-10",
      uploadedBy: "Admin Staff",
      fileUrl: "/documents/insurance-001.pdf"
    }
  ]
}

export default function MedicalRecordDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [activeTab, setActiveTab] = useState("overview")
  
  const handleBack = () => {
    router.back()
  }
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  const formatDateOnly = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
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
              <div className="text-xs text-muted-foreground">{recordData.id}</div>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Printer className="h-4 w-4" />
              Print
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </header>

      {/* Patient Info Banner */}
      <div className="border-b border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {recordData.patient.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{recordData.patient.name}</h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span>ID: {recordData.patient.id}</span>
                <span>{recordData.patient.age} years • {recordData.patient.gender}</span>
                <span>Blood Type: {recordData.patient.bloodType}</span>
                <div className="flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5 text-green-500" />
                  <span>{recordData.patient.insurance.provider} ({recordData.patient.insurance.status})</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Last Visit</p>
            <p className="font-medium">{formatDate(recordData.visit.date)}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4">
        <Tabs defaultValue="overview" onValueChange={setActiveTab}>
          <div className="mb-4 overflow-x-auto">
            <TabsList className="w-full">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span>Overview</span>
              </TabsTrigger>
              <TabsTrigger value="vitals" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                <span>Vitals</span>
              </TabsTrigger>
              <TabsTrigger value="diagnosis" className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4" />
                <span>Diagnosis</span>
              </TabsTrigger>
              <TabsTrigger value="treatment" className="flex items-center gap-2">
                <Pill className="h-4 w-4" />
                <span>Treatment</span>
              </TabsTrigger>
              <TabsTrigger value="labs" className="flex items-center gap-2">
                <Droplet className="h-4 w-4" />
                <span>Labs</span>
              </TabsTrigger>
              <TabsTrigger value="vaccinations" className="flex items-center gap-2">
                <Syringe className="h-4 w-4" />
                <span>Vaccinations</span>
              </TabsTrigger>
              <TabsTrigger value="documents" className="flex items-center gap-2">
                <FileCheck className="h-4 w-4" />
                <span>Documents</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Visit Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Visit Summary</CardTitle>
                  <CardDescription>
                    {recordData.visit.type} • {recordData.visit.department}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Date & Time</p>
                      <p>{formatDate(recordData.visit.date)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Provider</p>
                      <p>{recordData.visit.doctor}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Visit Type</p>
                      <p>{recordData.visit.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge variant="default">{recordData.visit.status}</Badge>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Reason for Visit</p>
                    <p>{recordData.visit.reason}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Notes</p>
                    <p className="whitespace-pre-line">{recordData.visit.notes}</p>
                  </div>
                  
                  {recordData.visit.followUp.required && (
                    <div className="rounded-lg bg-blue-50 p-3">
                      <div className="flex items-start gap-2">
                        <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <div>
                          <p className="font-medium text-blue-800">Follow-up Scheduled</p>
                          <p className="text-sm text-blue-700">
                            {formatDateOnly(recordData.visit.followUp.date)} • {recordData.visit.followUp.reason}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Patient Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Patient Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Contact Information</p>
                    <div className="mt-1 space-y-1">
                      <p>{recordData.patient.phone}</p>
                      <p>{recordData.patient.address}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Medical Information</p>
                    <div className="mt-1 space-y-1">
                      <p>Blood Type: {recordData.patient.bloodType}</p>
                      <div className="flex items-center gap-2">
                        <span>Insurance:</span>
                        <Badge variant="outline" className="gap-1">
                          <Shield className="h-3 w-3" />
                          {recordData.patient.insurance.provider} • {recordData.patient.insurance.number}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Allergies</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {recordData.patient.allergies.length > 0 ? (
                        recordData.patient.allergies.map((allergy, i) => (
                          <Badge key={i} variant="destructive" className="gap-1">
                            <AlertCircle className="h-3 w-3" />
                            {allergy}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">No known allergies</span>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Chronic Conditions</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {recordData.patient.conditions.length > 0 ? (
                        recordData.patient.conditions.map((condition, i) => (
                          <Badge key={i} variant="secondary" className="gap-1">
                            <FileWarning className="h-3 w-3" />
                            {condition}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">No chronic conditions</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                  <CardDescription>Common tasks for this patient</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                    <Button variant="outline" className="flex flex-col h-24 gap-2">
                      <FileText className="h-6 w-6" />
                      <span className="text-xs">New Note</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col h-24 gap-2">
                      <Pill className="h-6 w-6" />
                      <span className="text-xs">Prescribe</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col h-24 gap-2">
                      <Droplet className="h-6 w-6" />
                      <span className="text-xs">Order Labs</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col h-24 gap-2">
                      <Syringe className="h-6 w-6" />
                      <span className="text-xs">Vaccinate</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col h-24 gap-2">
                      <CalendarCheck className="h-6 w-6" />
                      <span className="text-xs">Schedule Follow-up</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col h-24 gap-2">
                      <MessageSquare className="h-6 w-6" />
                      <span className="text-xs">Message</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Vitals Tab */}
          <TabsContent value="vitals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Vital Signs</CardTitle>
                <CardDescription>
                  Recorded on {formatDate(recordData.vitals.recordedAt)} by {recordData.vitals.recordedBy}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">Blood Pressure</h3>
                      <Activity className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-2 text-2xl font-bold">{recordData.vitals.bloodPressure} <span className="text-sm font-normal text-muted-foreground">mmHg</span></p>
                    <div className="mt-1">
                      <Badge variant="default">Normal</Badge>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">Heart Rate</h3>
                      <Heart className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-2 text-2xl font-bold">{recordData.vitals.heartRate} <span className="text-sm font-normal text-muted-foreground">bpm</span></p>
                    <div className="mt-1">
                      <Badge variant="default">Normal</Badge>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">Temperature</h3>
                      <Thermometer className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-2 text-2xl font-bold">{recordData.vitals.temperature}°C</p>
                    <div className="mt-1">
                      <Badge variant="default">Normal</Badge>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">Oxygen Saturation</h3>
                      <Droplet className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-2 text-2xl font-bold">{recordData.vitals.oxygenSaturation}%</p>
                    <div className="mt-1">
                      <Badge variant="default">Normal</Badge>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">Respiratory Rate</h3>
                      <Activity className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-2 text-2xl font-bold">{recordData.vitals.respiratoryRate} <span className="text-sm font-normal text-muted-foreground">breaths/min</span></p>
                    <div className="mt-1">
                      <Badge variant="default">Normal</Badge>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-muted-foreground">BMI</h3>
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-2 text-2xl font-bold">{recordData.vitals.bmi.toFixed(1)} <span className="text-sm font-normal text-muted-foreground">kg/m²</span></p>
                    <div className="mt-1">
                      <Badge variant="default">Normal</Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {recordData.vitals.height} cm • {recordData.vitals.weight} kg
                    </p>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="mb-2 text-sm font-medium">Vital Signs History</h3>
                  <div className="rounded-lg border p-4 text-center text-muted-foreground">
                    <p>Vital signs history chart will be displayed here</p>
                    <p className="text-xs">(Interactive chart implementation would go here)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Diagnosis Tab */}
          <TabsContent value="diagnosis" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Diagnosis</CardTitle>
                <CardDescription>
                  Current and historical diagnoses for {recordData.patient.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-3 text-sm font-medium">Primary Diagnosis</h3>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium">{recordData.diagnosis.primary.description}</h4>
                          <p className="text-sm text-muted-foreground">
                            ICD-10: {recordData.diagnosis.primary.code} • {recordData.diagnosis.primary.type}
                          </p>
                        </div>
                        <Badge variant="destructive">Active</Badge>
                      </div>
                      <div className="mt-3 text-sm">
                        <p className="font-medium text-muted-foreground">Notes:</p>
                        <p className="mt-1">{recordData.diagnosis.notes}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-medium">Secondary Diagnoses</h3>
                      <Button variant="outline" size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Diagnosis
                      </Button>
                    </div>
                    
                    {recordData.diagnosis.secondary.length > 0 ? (
                      <div className="space-y-3">
                        {recordData.diagnosis.secondary.map((diag, i) => (
                          <div key={i} className="rounded-lg border p-4">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium">{diag.description}</h4>
                                <p className="text-sm text-muted-foreground">
                                  ICD-10: {diag.code} • {diag.type}
                                </p>
                              </div>
                              <Badge variant="secondary">Chronic</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-lg border border-dashed p-8 text-center">
                        <p className="text-muted-foreground">No secondary diagnoses recorded</p>
                        <Button variant="ghost" size="sm" className="mt-2">
                          Add Secondary Diagnosis
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="mb-3 text-sm font-medium">Differential Diagnosis</h3>
                    <div className="rounded-lg border border-dashed p-8 text-center">
                      <p className="text-muted-foreground">No differential diagnoses recorded</p>
                      <Button variant="ghost" size="sm" className="mt-2">
                        Add Differential Diagnosis
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Treatment Tab */}
          <TabsContent value="treatment" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Medications</CardTitle>
                <CardDescription>
                  Current and past medications for {recordData.patient.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recordData.treatment.medications.length > 0 ? (
                    <div className="space-y-3">
                      {recordData.treatment.medications.map((med, i) => (
                        <div key={i} className="rounded-lg border p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{med.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {med.dosage} • {med.frequency} • {med.duration}
                              </p>
                              <p className="mt-1 text-sm">
                                <span className="text-muted-foreground">Instructions:</span> {med.instructions}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">
                                Prescribed on {formatDateOnly(med.prescribedOn)}
                              </p>
                              <p className="text-sm">
                                <span className="text-muted-foreground">Refills:</span> {med.refills} remaining
                              </p>
                              <Button variant="link" size="sm" className="h-auto p-0 text-sm">
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-dashed p-8 text-center">
                      <p className="text-muted-foreground">No active medications</p>
                      <Button variant="ghost" size="sm" className="mt-2">
                        <Plus className="mr-2 h-4 w-4" />
                        Prescribe Medication
                      </Button>
                    </div>
                  )}
                  
                  <div className="mt-6">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-medium">Procedures</h3>
                      <Button variant="outline" size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Procedure
                      </Button>
                    </div>
                    
                    {recordData.treatment.procedures.length > 0 ? (
                      <div className="space-y-3">
                        {recordData.treatment.procedures.map((proc, i) => (
                          <div key={i} className="rounded-lg border p-4">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium">{proc.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {formatDateOnly(proc.date)}
                                </p>
                                <p className="mt-1 text-sm">
                                  <span className="text-muted-foreground">Notes:</span> {proc.notes}
                                </p>
                              </div>
                              <Button variant="ghost" size="sm" className="h-auto p-0 text-sm">
                                View Details
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-lg border border-dashed p-8 text-center">
                        <p className="text-muted-foreground">No procedures recorded</p>
                        <Button variant="ghost" size="sm" className="mt-2">
                          <Plus className="mr-2 h-4 w-4" />
                          Add Procedure
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-6">
                    <h3 className="mb-3 text-sm font-medium">Treatment Recommendations</h3>
                    {recordData.treatment.recommendations.length > 0 ? (
                      <ul className="space-y-2">
                        {recordData.treatment.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">No specific recommendations provided</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Labs Tab */}
          <TabsContent value="labs" className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Lab Results */}
              <Card>
                <CardHeader>
                  <CardTitle>Lab Results</CardTitle>
                  <CardDescription>
                    Laboratory test results for {recordData.patient.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {recordData.labResults.length > 0 ? (
                    <div className="space-y-4">
                      {recordData.labResults.map((lab, i) => (
                        <div key={i} className="rounded-lg border p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{lab.testName}</h4>
                              <p className="text-sm text-muted-foreground">
                                Ordered: {formatDateOnly(lab.orderedDate)} • {lab.status}
                              </p>
                              
                              <div className="mt-3 space-y-2">
                                {Object.entries(lab.results).map(([test, value]) => (
                                  <div key={test} className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">{test}:</span>
                                    <span className="font-medium">{value}</span>
                                  </div>
                                ))}
                              </div>
                              
                              {lab.notes && (
                                <div className="mt-3 rounded bg-muted p-2 text-sm">
                                  <p className="font-medium text-muted-foreground">Notes:</p>
                                  <p>{lab.notes}</p>
                                </div>
                              )}
                            </div>
                            <Button variant="ghost" size="sm" className="h-auto p-0 text-sm">
                              View Full Report
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-dashed p-8 text-center">
                      <p className="text-muted-foreground">No lab results available</p>
                      <Button variant="ghost" size="sm" className="mt-2">
                        <Plus className="mr-2 h-4 w-4" />
                        Order Lab Test
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              {/* Imaging Results */}
              <Card>
                <CardHeader>
                  <CardTitle>Imaging Results</CardTitle>
                  <CardDescription>
                    Radiology and other imaging studies for {recordData.patient.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {recordData.imaging.length > 0 ? (
                    <div className="space-y-4">
                      {recordData.imaging.map((img, i) => (
                        <div key={i} className="rounded-lg border p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{img.type}</h4>
                              <p className="text-sm text-muted-foreground">
                                {formatDateOnly(img.date)} • {img.status}
                              </p>
                              
                              <div className="mt-3">
                                <p className="text-sm font-medium text-muted-foreground">Findings:</p>
                                <p className="text-sm">{img.findings}</p>
                              </div>
                              
                              <div className="mt-2">
                                <p className="text-sm font-medium text-muted-foreground">Impression:</p>
                                <p className="text-sm">{img.impression}</p>
                              </div>
                              
                              <p className="mt-2 text-sm text-muted-foreground">
                                Radiologist: {img.radiologist}
                              </p>
                            </div>
                            <Button variant="ghost" size="sm" className="h-auto p-0 text-sm">
                              View Images
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-dashed p-8 text-center">
                      <p className="text-muted-foreground">No imaging studies available</p>
                      <Button variant="ghost" size="sm" className="mt-2">
                        <Plus className="mr-2 h-4 w-4" />
                        Order Imaging
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Vaccinations Tab */}
          <TabsContent value="vaccinations" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Vaccination Records</CardTitle>
                    <CardDescription>
                      Immunization history for {recordData.patient.name}
                    </CardDescription>
                  </div>
                  <Button>
                    <Syringe className="mr-2 h-4 w-4" />
                    Record Vaccination
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {recordData.vaccinations.length > 0 ? (
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="mb-3 text-sm font-medium">Upcoming Vaccinations</h3>
                      <div className="space-y-3">
                        {recordData.vaccinations
                          .filter(v => v.status === 'Scheduled' || v.status === 'Due')
                          .map((vax, i) => (
                            <div key={i} className="flex items-center justify-between rounded-md border p-3">
                              <div>
                                <h4 className="font-medium">{vax.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {vax.status} • Due {vax.nextDose ? formatDateOnly(vax.nextDose) : 'N/A'}
                                </p>
                              </div>
                              <Button size="sm" variant="outline">
                                Administer
                              </Button>
                            </div>
                          ))}
                        {recordData.vaccinations.filter(v => v.status === 'Scheduled' || v.status === 'Due').length === 0 && (
                          <p className="text-center text-sm text-muted-foreground">
                            No upcoming vaccinations scheduled
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="mb-3 text-sm font-medium">Vaccination History</h3>
                      <div className="space-y-3">
                        {recordData.vaccinations
                          .filter(v => v.status === 'Administered' || v.status === 'Completed')
                          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                          .map((vax, i) => (
                            <div key={i} className="rounded-lg border p-4">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h4 className="font-medium">{vax.name}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    Administered on {formatDateOnly(vax.date)}
                                  </p>
                                  <p className="mt-1 text-sm">
                                    <span className="text-muted-foreground">Lot #:</span> {vax.lotNumber}
                                  </p>
                                  <p className="text-sm">
                                    <span className="text-muted-foreground">Administered by:</span> {vax.administeredBy}
                                  </p>
                                  {vax.notes && (
                                    <div className="mt-2 rounded bg-muted p-2 text-sm">
                                      <p>{vax.notes}</p>
                                    </div>
                                  )}
                                </div>
                                <Badge variant="default">{vax.status}</Badge>
                              </div>
                              {vax.nextDose && (
                                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                                  <CalendarCheck className="h-4 w-4" />
                                  <span>Next dose due: {formatDateOnly(vax.nextDose)}</span>
                                </div>
                              )}
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed p-8 text-center">
                    <p className="text-muted-foreground">No vaccination records found</p>
                    <Button className="mt-2">
                      <Syringe className="mr-2 h-4 w-4" />
                      Record Vaccination
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Medical Documents</CardTitle>
                    <CardDescription>
                      Uploaded documents and reports for {recordData.patient.name}
                    </CardDescription>
                  </div>
                  <Button>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Document
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {recordData.documents.length > 0 ? (
                  <div className="space-y-3">
                    {recordData.documents.map((doc, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{doc.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {doc.type} • {formatDateOnly(doc.date)} • Uploaded by {doc.uploadedBy}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer">
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </a>
                          </Button>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed p-8 text-center">
                    <p className="text-muted-foreground">No documents uploaded yet</p>
                    <Button className="mt-2">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Document
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card">
        <div className="flex items-center justify-between p-3">
          <Button variant="outline" className="w-full mr-2">
            <MessageSquare className="mr-2 h-4 w-4" />
            Message Provider
          </Button>
          <Button className="w-full ml-2">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Follow-up
          </Button>
        </div>
      </nav>
    </div>
  )
}
