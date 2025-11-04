"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Users, Bell, AlertCircle, MapPin, TrendingUp, LogOut, Plus, Calendar, FileText } from "lucide-react"
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieLabelRenderProps } from "recharts"
import { useRouter } from "next/navigation"

const families = [
  {
    id: "F001",
    name: "Mukamana Family",
    address: "Kigali, Gasabo, Remera",
    children: 3,
    missedVaccines: 2,
    lastVisit: "2025-10-20",
    status: "urgent",
  },
  {
    id: "F002",
    name: "Habimana Family",
    address: "Kigali, Kicukiro, Gikondo",
    children: 2,
    missedVaccines: 0,
    lastVisit: "2025-10-25",
    status: "good",
  },
  {
    id: "F003",
    name: "Uwase Family",
    address: "Kigali, Nyarugenge, Nyamirambo",
    children: 1,
    missedVaccines: 1,
    lastVisit: "2025-10-15",
    status: "attention",
  },
  {
    id: "F004",
    name: "Niyonzima Family",
    address: "Kigali, Gasabo, Kimironko",
    children: 4,
    missedVaccines: 0,
    lastVisit: "2025-10-28",
    status: "good",
  },
]

const weeklyVisitsData = [
  { day: "Mon", visits: 8 },
  { day: "Tue", visits: 12 },
  { day: "Wed", visits: 10 },
  { day: "Thu", visits: 14 },
  { day: "Fri", visits: 11 },
  { day: "Sat", visits: 6 },
  { day: "Sun", visits: 3 },
]

const familyStatusData = [
  { name: "Good", value: 2, fill: "#10b981" },
  { name: "Attention", value: 1, fill: "#f59e0b" },
  { name: "Urgent", value: 1, fill: "#ef4444" },
]

const vaccineCompletionData = [
  { vaccine: "BCG", completion: 95 },
  { vaccine: "Polio 1", completion: 92 },
  { vaccine: "DTP 1", completion: 90 },
  { vaccine: "Polio 2", completion: 88 },
  { vaccine: "DTP 2", completion: 85 },
]

export default function CHWDashboard() {
  const router = useRouter()
  
  const handleLogout = () => {
    router.push("/signin")
  }
  
  const handleScheduleVisit = (familyId: string) => {
    // In a real app, this would navigate to a scheduling page or open a modal
    console.log(`Scheduling visit for family ${familyId}`)
  }
  
  const totalFamilies = families.length
  const totalChildren = families.reduce((sum, f) => sum + f.children, 0)
  const totalMissed = families.reduce((sum, f) => sum + f.missedVaccines, 0)
  const urgentFamilies = families.filter((f) => f.status === "urgent").length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-red-500 mr-2" />
            <h1 className="text-2xl font-bold text-gray-900">e-Umurinzi CHW</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
            </Button>
            <Button variant="outline" onClick={handleLogout} className="flex items-center">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Welcome Card */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Welcome back, CHW!</h2>
                <p className="text-gray-600 mt-1">Here's what's happening in your community today.</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  New Visit
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Families</p>
                  <p className="text-2xl font-semibold">{totalFamilies}</p>
                </div>
                <div className="p-3 rounded-full bg-blue-100">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-green-600">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span>+2 this month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Upcoming Visits</p>
                  <p className="text-2xl font-semibold">8</p>
                </div>
                <div className="p-3 rounded-full bg-amber-100">
                  <Calendar className="h-6 w-6 text-amber-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-blue-600">
                  <span>3 today</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Missed Vaccines</p>
                  <p className="text-2xl font-semibold">{totalMissed}</p>
                </div>
                <div className="p-3 rounded-full bg-red-100">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-red-600">
                  <span>Urgent attention needed</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Active Insurance</p>
                  <p className="text-2xl font-semibold">18</p>
                </div>
                <div className="p-3 rounded-full bg-green-100">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-green-600">
                  <span>75% coverage</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Families Needing Attention */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                  Families Needing Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {families
                    .filter(family => family.status !== "good")
                    .map((family) => (
                      <div key={family.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">{family.name}</h3>
                            <p className="text-sm text-gray-500 flex items-center mt-1">
                              <MapPin className="h-3.5 w-3.5 mr-1" />
                              {family.address}
                            </p>
                            <div className="mt-2 flex items-center text-sm">
                              <span className="text-gray-500">Last visit:</span>
                              <span className="ml-1 font-medium">{new Date(family.lastVisit).toLocaleDateString()}</span>
                              {family.status === "urgent" && (
                                <Badge variant="destructive" className="ml-2">
                                  Urgent
                                </Badge>
                              )}
                              {family.status === "attention" && (
                                <Badge variant="outline" className="ml-2 text-amber-600 border-amber-300">
                                  Needs Follow-up
                                </Badge>
                              )}
                            </div>
                            {family.missedVaccines > 0 && (
                              <p className="text-sm text-red-600 mt-1">
                                {family.missedVaccines} missed vaccine{family.missedVaccines > 1 ? 's' : ''}
                              </p>
                            )}
                          </div>
                          <Button variant="outline" size="sm" onClick={() => handleScheduleVisit(family.id)}>
                            Schedule Visit
                          </Button>
                        </div>
                      </div>
                    ))}
                  
                  {families.filter(family => family.status !== "good").length === 0 && (
                    <div className="text-center py-6 text-gray-500">
                      <p>No families currently need attention. Great job!</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Single Chart Section */}
          <div className="space-y-6">
            {/* Vaccination Coverage */}
            <Card>
              <CardHeader>
                <CardTitle>Vaccination Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Vaccinated', value: 78 },
                          { name: 'Pending', value: 15 },
                          { name: 'Overdue', value: 7 },
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ cx = 0, cy = 0, midAngle = 0, innerRadius = 0, outerRadius = 0, percent = 0, index = 0 }) => {
                          const RADIAN = Math.PI / 180;
                          const radius = 25 + innerRadius + (outerRadius - innerRadius);
                          const x = Number(cx) + radius * Math.cos(-midAngle * RADIAN);
                          const y = Number(cy) + radius * Math.sin(-midAngle * RADIAN);
                          const label = ['Vaccinated', 'Pending', 'Overdue'][index] || '';
                          
                          return (
                            <text
                              key={`label-${index}`}
                              x={x}
                              y={y}
                              fill="#666"
                              textAnchor={x > Number(cx) ? 'start' : 'end'}
                              dominantBaseline="central"
                              className="text-xs"
                            >
                              {`${label} ${(percent * 100).toFixed(0)}%`}
                            </text>
                          );
                        }}
                      >
                        <Cell fill="#10B981" />
                        <Cell fill="#F59E0B" />
                        <Cell fill="#EF4444" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm">
                    <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                    <span>78% Fully Vaccinated</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="h-3 w-3 rounded-full bg-amber-500 mr-2"></div>
                    <span>15% Pending</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="h-3 w-3 rounded-full bg-red-500 mr-2"></div>
                    <span>7% Overdue</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Insurance Status */}
            <Card>
              <CardHeader>
                <CardTitle>Insurance Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Active Policies</span>
                    <span className="text-sm font-semibold">18/24 families</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm text-blue-700">RSSB</p>
                      <p className="text-lg font-semibold">12</p>
                      <p className="text-xs text-gray-500">families</p>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <p className="text-sm text-purple-700">MMI</p>
                      <p className="text-lg font-semibold">6</p>
                      <p className="text-xs text-gray-500">families</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-2" size="sm">
                    View All Policies
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
