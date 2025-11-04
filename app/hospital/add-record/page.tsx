"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Heart, ArrowLeft, Plus } from "lucide-react"

export default function AddRecord() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const patientId = searchParams.get("patientId") || ""
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    type: "Check-up",
    description: "",
    medicine: "",
    provider: "",
    facility: "Kigali University Hospital",
    notes: "",
    symptoms: "",
    diagnosis: "",
    treatmentPlan: "",
    followUpDate: "",
    vitals: {
      temperature: "",
      heartRate: "",
      bloodPressure: "",
      respiratoryRate: "",
      oxygenSaturation: "",
    },
    labResults: "",
    prescriptions: "",
    referral: "",
    vaccineAdministered: "",
    vaccineRoute: "",
    vaccineLot: "",
    nextVaccineDate: "",
    additionalTitle: "",
    additionalDescription: "",
    chronicDiseases: ["None"],
    allergies: ["Penicillin"],
    permanentConditions: ["None"],
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    if (name.startsWith("vitals.")) {
      const vitalName = name.split(".")[1]
      setFormData(prev => ({
        ...prev,
        vitals: {
          ...prev.vitals,
          [vitalName]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log("Record submitted:", { patientId, ...formData })
    // Redirect back to records page
    router.push(`/hospital/records?search=${patientId}`)
  }

  const recordTypes = [
    "Check-up",
    "Vaccination",
    "Treatment",
    "Lab Test",
    "Consultation",
    "Emergency",
    "Follow-up",
    "Surgery",
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-4">
        <div className="flex items-center gap-3">
          <Link href="/hospital/records">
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
              <div className="text-xs text-muted-foreground">Add Medical Record</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="space-y-4 p-4">
        {/* Patient Info */}
        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Patient Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Patient ID</p>
                <p className="font-semibold">{patientId || "Not specified"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Record Date</p>
                <p className="font-semibold">{formData.date}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Add Record Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Visit Date *</label>
                  <Input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Record Type *</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                    className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  >
                    {recordTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Brief description of the visit"
                  required
                  rows={3}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Provider Name *</label>
                  <Input
                    type="text"
                    name="provider"
                    value={formData.provider}
                    onChange={handleInputChange}
                    placeholder="e.g., Dr. Mukasa"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Facility</label>
                  <Input
                    type="text"
                    name="facility"
                    value={formData.facility}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Clinical Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Clinical Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Symptoms</label>
                <textarea
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleInputChange}
                  placeholder="List any symptoms reported by patient"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Diagnosis</label>
                <textarea
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleInputChange}
                  placeholder="Clinical diagnosis"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Treatment Plan</label>
                <textarea
                  name="treatmentPlan"
                  value={formData.treatmentPlan}
                  onChange={handleInputChange}
                  placeholder="Recommended treatment plan"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Clinical Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Additional clinical notes"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Follow-up Date</label>
                  <Input
                    type="date"
                    name="followUpDate"
                    value={formData.followUpDate}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Referral (if needed)</label>
                  <Input
                    type="text"
                    name="referral"
                    value={formData.referral}
                    onChange={handleInputChange}
                    placeholder="e.g., Specialist name/department"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vital Signs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Vital Signs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Temperature (°C)</label>
                  <Input
                    type="number"
                    step="0.1"
                    name="vitals.temperature"
                    value={formData.vitals.temperature}
                    onChange={handleInputChange}
                    placeholder="e.g., 37.5"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Heart Rate (bpm)</label>
                  <Input
                    type="number"
                    name="vitals.heartRate"
                    value={formData.vitals.heartRate}
                    onChange={handleInputChange}
                    placeholder="e.g., 72"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Blood Pressure (mmHg)</label>
                  <Input
                    type="text"
                    name="vitals.bloodPressure"
                    value={formData.vitals.bloodPressure}
                    onChange={handleInputChange}
                    placeholder="e.g., 120/80"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Respiratory Rate (breaths/min)</label>
                  <Input
                    type="number"
                    name="vitals.respiratoryRate"
                    value={formData.vitals.respiratoryRate}
                    onChange={handleInputChange}
                    placeholder="e.g., 16"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Oxygen Saturation (%)</label>
                <Input
                  type="number"
                  step="0.1"
                  name="vitals.oxygenSaturation"
                  value={formData.vitals.oxygenSaturation}
                  onChange={handleInputChange}
                  placeholder="e.g., 98.5"
                />
              </div>
            </CardContent>
          </Card>

          {/* Medication & Prescriptions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Medication & Prescriptions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Medicine/Medication</label>
                <textarea
                  name="medicine"
                  value={formData.medicine}
                  onChange={handleInputChange}
                  placeholder="List medicines prescribed (name, dosage, frequency)"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Prescriptions</label>
                <textarea
                  name="prescriptions"
                  value={formData.prescriptions}
                  onChange={handleInputChange}
                  placeholder="Detailed prescription information"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Vaccination Information (if applicable) */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Vaccination Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Vaccine Administered</label>
                  <Input
                    type="text"
                    name="vaccineAdministered"
                    value={formData.vaccineAdministered}
                    onChange={handleInputChange}
                    placeholder="e.g., Polio 2"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Route of Administration</label>
                  <Input
                    type="text"
                    name="vaccineRoute"
                    value={formData.vaccineRoute}
                    onChange={handleInputChange}
                    placeholder="e.g., Oral, Intramuscular"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Vaccine Lot Number</label>
                  <Input
                    type="text"
                    name="vaccineLot"
                    value={formData.vaccineLot}
                    onChange={handleInputChange}
                    placeholder="Lot/Batch number"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Next Vaccine Date</label>
                  <Input
                    type="date"
                    name="nextVaccineDate"
                    value={formData.nextVaccineDate}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lab Results */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Lab Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <label className="text-sm font-medium">Lab Test Results</label>
                <textarea
                  name="labResults"
                  value={formData.labResults}
                  onChange={handleInputChange}
                  placeholder="Test name, results, reference ranges, notes"
                  rows={3}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Critical Information - Editable */}
          <Card className="border-destructive/30 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-lg text-destructive">Critical Information</CardTitle>
              <p className="text-xs text-muted-foreground">Update patient's critical medical information if new findings are discovered</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Allergies</label>
                <textarea
                  name="allergies"
                  value={formData.allergies.join(", ")}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    allergies: e.target.value.split(",").map(item => item.trim()).filter(item => item)
                  }))}
                  placeholder="e.g., Penicillin, Peanuts, Latex"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Chronic Diseases</label>
                <textarea
                  name="chronicDiseases"
                  value={formData.chronicDiseases.join(", ")}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    chronicDiseases: e.target.value.split(",").map(item => item.trim()).filter(item => item)
                  }))}
                  placeholder="e.g., Diabetes, Hypertension, Asthma"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Permanent Conditions</label>
                <textarea
                  name="permanentConditions"
                  value={formData.permanentConditions.join(", ")}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    permanentConditions: e.target.value.split(",").map(item => item.trim()).filter(item => item)
                  }))}
                  placeholder="e.g., Heart condition, Kidney disease"
                  rows={2}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Additional Information</CardTitle>
              <p className="text-xs text-muted-foreground">Any other crucial information the doctor thinks is important</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title/Category</label>
                <Input
                  type="text"
                  name="additionalTitle"
                  value={formData.additionalTitle}
                  onChange={handleInputChange}
                  placeholder="e.g., Family History, Social History, Lifestyle"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Description</label>
                <textarea
                  name="additionalDescription"
                  value={formData.additionalDescription}
                  onChange={handleInputChange}
                  placeholder="Describe any additional important information about the patient's health or condition"
                  rows={4}
                  className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1"
            >
              <Plus className="mr-2 h-4 w-4" />
              Save Medical Record
            </Button>
            <Link href="/hospital/records" className="flex-1">
              <Button type="button" variant="outline" className="w-full">
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}
