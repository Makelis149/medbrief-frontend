"use client"

import { t } from "@/lib/i18n"
import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Calendar,
  Edit,
  FileText,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  Sparkles,
  User,
  AlertTriangle,
  Pill,
  History,
  FolderOpen,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PatientNotes } from "./patient-notes"
import { PatientDocuments } from "./patient-documents"
import { PatientAppointments } from "./patient-appointments"
import { AiSnapshotDialog } from "@/components/ai-snapshot/ai-snapshot-dialog"

// Mock patient data - in production, fetch by ID
const mockPatient = {
  id: "p1",
  firstName: "Jean",
  lastName: "Dupont",
  email: "jean.dupont@email.com",
  phone: "+33 6 12 34 56 78",
  dateOfBirth: new Date("1985-03-15"),
  gender: "male",
  address: "123 Rue de la Paix",
  city: "Paris",
  postalCode: "75001",
  country: "France",
  emergencyContactName: "Marie Dupont",
  emergencyContactPhone: "+33 6 99 88 77 66",
  emergencyContactRelation: "Spouse",
  allergies: ["Penicillin", "Latex"],
  currentMedications: ["Ibuprofen 400mg PRN", "Vitamin D 1000IU daily"],
  medicalHistory:
    "Previous ACL reconstruction (2019). Chronic lower back pain since 2021. No significant cardiovascular history.",
  insuranceProvider: "AXA Health",
  insuranceNumber: "AXA-2024-789456",
  status: "active" as const,
  primaryPractitionerId: "dr1",
  tags: ["Chronic Pain", "Follow-up", "Post-Surgery"],
  createdAt: new Date("2023-06-15"),
  updatedAt: new Date("2024-01-20"),
}

interface PatientProfileContentProps {
  patientId: string
}

export function PatientProfileContent({ patientId }: PatientProfileContentProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [snapshotDialogOpen, setSnapshotDialogOpen] = useState(false)

  // In production, fetch patient by patientId
  const patient = mockPatient

  const age = calculateAge(patient.dateOfBirth)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/patients">
            <ArrowLeft className="size-4" />
            <span className="sr-only">Back to patients</span>
          </Link>
        </Button>
        <div className="flex-1 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarFallback className="bg-accent text-accent-foreground text-xl">
                {patient.firstName[0]}
                {patient.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {patient.firstName} {patient.lastName}
                </h1>
                <Badge
                  variant="outline"
                  className={`capitalize ${
                    patient.status === "active"
                      ? "bg-success/10 text-success border-success/20"
                      : ""
                  }`}
                >
                  {patient.status}
                </Badge>
              </div>
              <p className="text-muted-foreground">
                {age} years old • {patient.gender === "male" ? "Male" : "Female"} • Patient since{" "}
                {patient.createdAt.toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </p>
              <div className="flex gap-1 mt-1">
                {patient.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setSnapshotDialogOpen(true)}
            >
              <Sparkles className="mr-2 size-4" />
              AI Snapshot
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/patients/${patientId}/edit`}>
                <Edit className="mr-2 size-4" />
                Edit
              </Link>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="size-4" />
                  <span className="sr-only">More options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Schedule Appointment</DropdownMenuItem>
                <DropdownMenuItem>Add Note</DropdownMenuItem>
                <DropdownMenuItem>Upload Document</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Export Record</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  Archive Patient
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">
            <User className="mr-2 size-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="notes">
            <FileText className="mr-2 size-4" />
            Notes
          </TabsTrigger>
          <TabsTrigger value="documents">
            <FolderOpen className="mr-2 size-4" />
            Documents
          </TabsTrigger>
          <TabsTrigger value="appointments">
            <Calendar className="mr-2 size-4" />
            Appointments
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="size-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">{patient.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="size-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">{patient.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="size-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Address</p>
                    <p className="text-sm text-muted-foreground">
                      {patient.address}
                      <br />
                      {patient.postalCode} {patient.city}, {patient.country}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium">{patient.emergencyContactName}</p>
                  <p className="text-sm text-muted-foreground">
                    {patient.emergencyContactRelation}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="size-4 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">{patient.emergencyContactPhone}</p>
                </div>
              </CardContent>
            </Card>

            {/* Insurance */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Insurance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-sm font-medium">{patient.insuranceProvider}</p>
                  <p className="text-sm text-muted-foreground">Policy: {patient.insuranceNumber}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Medical Information */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Allergies & Medications */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="size-4 text-warning" />
                  Allergies & Medications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Known Allergies</p>
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies.map((allergy) => (
                      <Badge
                        key={allergy}
                        variant="outline"
                        className="bg-destructive/10 text-destructive border-destructive/20"
                      >
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Pill className="size-4 text-muted-foreground" />
                    Current Medications
                  </p>
                  <ul className="space-y-1">
                    {patient.currentMedications.map((med, index) => (
                      <li key={index} className="text-sm text-muted-foreground">
                        • {med}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Medical History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <History className="size-4 text-muted-foreground" />
                  Medical History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {patient.medicalHistory}
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes">
          <PatientNotes patientId={patientId} />
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents">
          <PatientDocuments patientId={patientId} />
        </TabsContent>

        {/* Appointments Tab */}
        <TabsContent value="appointments">
          <PatientAppointments patientId={patientId} />
        </TabsContent>
      </Tabs>

      {/* AI Snapshot Dialog */}
      <AiSnapshotDialog
        open={snapshotDialogOpen}
        onOpenChange={setSnapshotDialogOpen}
        patientId={patientId}
        patientName={`${patient.firstName} ${patient.lastName}`}
      />
    </div>
  )
}

function calculateAge(dob: Date) {
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--
  }
  return age
}
