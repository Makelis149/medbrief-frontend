"use client"

import React from "react"

import { useState, useEffect } from "react"
import {
  ArrowRight,
  Check,
  AlertCircle,
  GripVertical,
  Save,
  FolderOpen,
  Stethoscope,
  Brain,
  Activity,
  Heart,
  Baby,
  Bone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import type { ImportData, FieldMapping } from "../import-wizard"

// Specialty types
type Specialty =
  | "general"
  | "psychology"
  | "physiotherapy"
  | "cardiology"
  | "pediatrics"
  | "orthopedics"

// Specialty-specific field configurations
interface SpecialtyTemplate {
  id: Specialty
  label: string
  icon: React.ReactNode
  description: string
  priorityFields: string[]
  additionalFields: Array<{ id: string; label: string; group: string }>
}

const specialtyTemplates: SpecialtyTemplate[] = [
  {
    id: "general",
    label: "General Practice",
    icon: <Stethoscope className="size-5" />,
    description: "Standard patient fields for general medicine",
    priorityFields: ["firstName", "lastName", "dateOfBirth", "phone", "email", "allergies"],
    additionalFields: [],
  },
  {
    id: "psychology",
    label: "Psychology / Mental Health",
    icon: <Brain className="size-5" />,
    description: "Includes mental health assessment fields",
    priorityFields: ["firstName", "lastName", "dateOfBirth", "emergencyContactName", "emergencyContactPhone"],
    additionalFields: [
      { id: "referralSource", label: "Referral Source", group: "Clinical" },
      { id: "primaryConcern", label: "Primary Concern", group: "Clinical" },
      { id: "therapyHistory", label: "Previous Therapy History", group: "Clinical" },
      { id: "riskAssessment", label: "Risk Assessment Notes", group: "Clinical" },
      { id: "consentStatus", label: "Consent Status", group: "Administrative" },
    ],
  },
  {
    id: "physiotherapy",
    label: "Physiotherapy",
    icon: <Activity className="size-5" />,
    description: "Physical therapy specific fields",
    priorityFields: ["firstName", "lastName", "dateOfBirth", "phone", "allergies", "medicalHistory"],
    additionalFields: [
      { id: "primaryComplaint", label: "Primary Complaint", group: "Clinical" },
      { id: "injuryDate", label: "Date of Injury/Onset", group: "Clinical" },
      { id: "functionalLimitations", label: "Functional Limitations", group: "Clinical" },
      { id: "painScale", label: "Pain Scale (0-10)", group: "Clinical" },
      { id: "referringPhysician", label: "Referring Physician", group: "Administrative" },
      { id: "activityLevel", label: "Activity Level", group: "Clinical" },
    ],
  },
  {
    id: "cardiology",
    label: "Cardiology",
    icon: <Heart className="size-5" />,
    description: "Cardiovascular-specific fields",
    priorityFields: ["firstName", "lastName", "dateOfBirth", "phone", "currentMedications", "allergies"],
    additionalFields: [
      { id: "cardiacHistory", label: "Cardiac History", group: "Clinical" },
      { id: "bloodPressure", label: "Recent Blood Pressure", group: "Clinical" },
      { id: "cholesterolLevels", label: "Cholesterol Levels", group: "Clinical" },
      { id: "familyCardiacHistory", label: "Family Cardiac History", group: "Clinical" },
      { id: "smokingStatus", label: "Smoking Status", group: "Lifestyle" },
    ],
  },
  {
    id: "pediatrics",
    label: "Pediatrics",
    icon: <Baby className="size-5" />,
    description: "Child-specific with guardian fields",
    priorityFields: ["firstName", "lastName", "dateOfBirth", "allergies"],
    additionalFields: [
      { id: "guardianName", label: "Guardian/Parent Name", group: "Guardian" },
      { id: "guardianPhone", label: "Guardian Phone", group: "Guardian" },
      { id: "guardianEmail", label: "Guardian Email", group: "Guardian" },
      { id: "birthWeight", label: "Birth Weight", group: "Clinical" },
      { id: "developmentalNotes", label: "Developmental Notes", group: "Clinical" },
      { id: "vaccinations", label: "Vaccination Status", group: "Clinical" },
      { id: "schoolName", label: "School Name", group: "Administrative" },
    ],
  },
  {
    id: "orthopedics",
    label: "Orthopedics",
    icon: <Bone className="size-5" />,
    description: "Musculoskeletal-specific fields",
    priorityFields: ["firstName", "lastName", "dateOfBirth", "phone", "medicalHistory", "allergies"],
    additionalFields: [
      { id: "affectedArea", label: "Affected Body Area", group: "Clinical" },
      { id: "surgicalHistory", label: "Surgical History", group: "Clinical" },
      { id: "imagingResults", label: "Imaging Results", group: "Clinical" },
      { id: "mobilityStatus", label: "Mobility Status", group: "Clinical" },
      { id: "occupationType", label: "Occupation Type", group: "Lifestyle" },
    ],
  },
]

// Base target patient fields
const baseTargetFields = [
  { id: "firstName", label: "First Name", required: true, group: "Identity" },
  { id: "lastName", label: "Last Name", required: true, group: "Identity" },
  { id: "dateOfBirth", label: "Date of Birth", required: true, group: "Identity" },
  { id: "gender", label: "Gender", required: false, group: "Identity" },
  { id: "nationalId", label: "National ID", required: false, group: "Identity" },
  { id: "email", label: "Email", required: false, group: "Contact" },
  { id: "phone", label: "Phone", required: false, group: "Contact" },
  { id: "address", label: "Address", required: false, group: "Contact" },
  { id: "city", label: "City", required: false, group: "Contact" },
  { id: "postalCode", label: "Postal Code", required: false, group: "Contact" },
  { id: "country", label: "Country", required: false, group: "Contact" },
  { id: "emergencyContactName", label: "Emergency Contact Name", required: false, group: "Emergency" },
  { id: "emergencyContactPhone", label: "Emergency Contact Phone", required: false, group: "Emergency" },
  { id: "allergies", label: "Allergies", required: false, group: "Medical" },
  { id: "medicalHistory", label: "Medical History", required: false, group: "Medical" },
  { id: "currentMedications", label: "Current Medications", required: false, group: "Medical" },
  { id: "insuranceProvider", label: "Insurance Provider", required: false, group: "Insurance" },
  { id: "insuranceNumber", label: "Insurance Number", required: false, group: "Insurance" },
]

// Auto-mapping suggestions based on common field names
const autoMappingSuggestions: Record<string, string[]> = {
  firstName: ["First Name", "FirstName", "first_name", "Given Name", "Prénom"],
  lastName: ["Last Name", "LastName", "last_name", "Family Name", "Nom", "Surname"],
  dateOfBirth: ["Date of Birth", "DOB", "Birth Date", "DateOfBirth", "Birthday"],
  email: ["Email", "E-mail", "Email Address", "Courriel"],
  phone: ["Phone", "Telephone", "Phone Number", "Mobile", "Tel", "Téléphone"],
  address: ["Address", "Street Address", "Street", "Adresse"],
  allergies: ["Allergies", "Known Allergies", "Allergy"],
  insuranceNumber: ["Insurance ID", "Insurance Number", "Policy Number"],
  guardianName: ["Guardian Name", "Parent Name", "Parent/Guardian"],
  guardianPhone: ["Guardian Phone", "Parent Phone"],
  primaryComplaint: ["Chief Complaint", "Primary Complaint", "Reason for Visit"],
}

interface MappingStepProps {
  importData: ImportData
  updateImportData: (data: Partial<ImportData>) => void
  onNext: () => void
  onPrev: () => void
}

export function MappingStep({
  importData,
  updateImportData,
  onNext,
  onPrev,
}: MappingStepProps) {
  const [mappings, setMappings] = useState<FieldMapping[]>([])
  const [targetFields, setTargetFields] = useState(baseTargetFields)
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty>("general")
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false)
  const [saveTemplateDialogOpen, setSaveTemplateDialogOpen] = useState(false)
  const [customTemplateName, setCustomTemplateName] = useState("")

  const sourceFields = importData.extractedData.length > 0
    ? Object.keys(importData.extractedData[0])
    : []

  // Apply specialty template
  const applySpecialtyTemplate = (specialty: Specialty) => {
    const template = specialtyTemplates.find((t) => t.id === specialty)
    if (!template) return

    // Combine base fields with specialty-specific fields
    const specialtyFields = template.additionalFields.map((f) => ({
      ...f,
      required: false,
    }))
    setTargetFields([...baseTargetFields, ...specialtyFields])
    setSelectedSpecialty(specialty)
    setTemplateDialogOpen(false)
  }

  // Initialize mappings with auto-suggestions
  useEffect(() => {
    const initialMappings: FieldMapping[] = sourceFields.map((sourceField) => {
      // Try to find a matching target field
      let suggestedTarget = ""
      let confidence = 0

      for (const [targetId, aliases] of Object.entries(autoMappingSuggestions)) {
        if (aliases.some((alias) => 
          alias.toLowerCase() === sourceField.toLowerCase() ||
          sourceField.toLowerCase().includes(alias.toLowerCase())
        )) {
          suggestedTarget = targetId
          confidence = 0.9
          break
        }
      }

      // Special case for "Full Name" -> needs splitting
      if (sourceField.toLowerCase().includes("full name") || sourceField.toLowerCase() === "name") {
        suggestedTarget = "firstName" // Will need special handling
        confidence = 0.7
      }

      return {
        sourceField,
        targetField: suggestedTarget,
        confidence,
        isCustomField: false,
      }
    })

    setMappings(initialMappings)
  }, [sourceFields])

  const handleSaveTemplate = () => {
    // In production, this would save to a database
    // For now, we just show a success state
    setSaveTemplateDialogOpen(false)
    setCustomTemplateName("")
  }

  const updateMapping = (sourceField: string, targetField: string) => {
    setMappings((prev) =>
      prev.map((m) =>
        m.sourceField === sourceField
          ? { ...m, targetField, confidence: targetField ? 1 : 0 }
          : m
      )
    )
  }

  const getMappedCount = () => {
    return mappings.filter((m) => m.targetField).length
  }

  const getRequiredMapped = () => {
    const requiredFields = targetFields.filter((f) => f.required).map((f) => f.id)
    return requiredFields.filter((rf) => mappings.some((m) => m.targetField === rf)).length
  }

  const requiredFieldsCount = targetFields.filter((f) => f.required).length
  const allRequiredMapped = getRequiredMapped() === requiredFieldsCount

  const handleContinue = () => {
    updateImportData({ fieldMappings: mappings })
    onNext()
  }

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.9) {
      return <Badge className="bg-success/10 text-success">High</Badge>
    } else if (confidence >= 0.7) {
      return <Badge className="bg-warning/10 text-warning">Medium</Badge>
    } else if (confidence > 0) {
      return <Badge className="bg-muted text-muted-foreground">Low</Badge>
    }
    return null
  }

  const currentTemplate = specialtyTemplates.find((t) => t.id === selectedSpecialty)

  return (
    <div className="space-y-6">
      {/* Specialty Template Selector */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Mapping Template</CardTitle>
              <CardDescription>
                Select a specialty template to customize available fields
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {/* Template Selector Dialog */}
              <Dialog open={templateDialogOpen} onOpenChange={setTemplateDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <FolderOpen className="mr-2 size-4" />
                    Change Template
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Select Specialty Template</DialogTitle>
                    <DialogDescription>
                      Choose a template that matches your practice specialty to see relevant patient fields
                    </DialogDescription>
                  </DialogHeader>
                  <RadioGroup
                    value={selectedSpecialty}
                    onValueChange={(value) => applySpecialtyTemplate(value as Specialty)}
                    className="grid grid-cols-2 gap-3 pt-4"
                  >
                    {specialtyTemplates.map((template) => (
                      <div key={template.id}>
                        <RadioGroupItem
                          value={template.id}
                          id={template.id}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={template.id}
                          className="flex items-start gap-3 rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-accent cursor-pointer"
                        >
                          <div className="rounded-lg bg-muted p-2">{template.icon}</div>
                          <div className="flex-1">
                            <p className="font-medium">{template.label}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {template.description}
                            </p>
                            {template.additionalFields.length > 0 && (
                              <p className="text-xs text-accent mt-2">
                                +{template.additionalFields.length} specialty fields
                              </p>
                            )}
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </DialogContent>
              </Dialog>

              {/* Save Template Dialog */}
              <Dialog open={saveTemplateDialogOpen} onOpenChange={setSaveTemplateDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Save className="mr-2 size-4" />
                    Save as Template
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Save Mapping Template</DialogTitle>
                    <DialogDescription>
                      Save your current field mappings as a reusable template for future imports
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="template-name">Template Name</Label>
                      <Input
                        id="template-name"
                        placeholder="e.g., My Clinic Export Format"
                        value={customTemplateName}
                        onChange={(e) => setCustomTemplateName(e.target.value)}
                      />
                    </div>
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-sm font-medium mb-2">Template Summary</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>
                          Based on:{" "}
                          <span className="text-foreground">{currentTemplate?.label}</span>
                        </li>
                        <li>
                          Mapped fields:{" "}
                          <span className="text-foreground">{getMappedCount()}</span>
                        </li>
                        <li>
                          Source columns:{" "}
                          <span className="text-foreground">{sourceFields.length}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setSaveTemplateDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSaveTemplate} disabled={!customTemplateName.trim()}>
                      Save Template
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <div className="rounded-lg bg-accent/10 p-2">{currentTemplate?.icon}</div>
            <div className="flex-1">
              <p className="font-medium text-sm">{currentTemplate?.label}</p>
              <p className="text-xs text-muted-foreground">
                {currentTemplate?.additionalFields.length
                  ? `${baseTargetFields.length + currentTemplate.additionalFields.length} available fields`
                  : `${baseTargetFields.length} standard fields`}
              </p>
            </div>
            {currentTemplate && currentTemplate.additionalFields.length > 0 && (
              <Badge variant="secondary" className="text-xs">
                +{currentTemplate.additionalFields.length} specialty fields
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Progress Summary */}
      <Card className="bg-muted/50">
        <CardContent className="pt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Mapping Progress</span>
            <span className="text-sm text-muted-foreground">
              {getMappedCount()} of {sourceFields.length} fields mapped
            </span>
          </div>
          <Progress value={(getMappedCount() / sourceFields.length) * 100} className="h-2" />
          <div className="flex items-center gap-2 mt-3">
            {allRequiredMapped ? (
              <Badge className="bg-success/10 text-success">
                <Check className="mr-1 size-3" />
                All required fields mapped
              </Badge>
            ) : (
              <Badge variant="outline" className="text-warning border-warning">
                <AlertCircle className="mr-1 size-3" />
                {requiredFieldsCount - getRequiredMapped()} required field(s) missing
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Field Mappings */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Field Mappings</p>
          <p className="text-xs text-muted-foreground">
            Drag fields or use dropdowns to map columns
          </p>
        </div>

        <div className="space-y-2">
          {mappings.map((mapping) => (
            <Card key={mapping.sourceField} className="overflow-hidden">
              <CardContent className="p-3">
                <div className="flex items-center gap-4">
                  {/* Source Field */}
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <GripVertical className="size-4 text-muted-foreground cursor-grab" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{mapping.sourceField}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        Sample: {String(importData.extractedData[0]?.[mapping.sourceField as keyof (typeof importData.extractedData)[0]] || "—")}
                      </p>
                    </div>
                  </div>

                  {/* Arrow */}
                  <ArrowRight className="size-4 text-muted-foreground flex-shrink-0" />

                  {/* Target Field Selector */}
                  <div className="flex items-center gap-2 flex-1">
                    <Select
                      value={mapping.targetField}
                      onValueChange={(value) => updateMapping(mapping.sourceField, value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select target field..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__skip__">
                          <span className="text-muted-foreground">Skip this field</span>
                        </SelectItem>
                        {Object.entries(
                          targetFields.reduce<Record<string, typeof targetFields>>((acc, field) => {
                            if (!acc[field.group]) acc[field.group] = []
                            acc[field.group].push(field)
                            return acc
                          }, {})
                        ).map(([group, fields]) => (
                          <div key={group}>
                            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                              {group}
                            </div>
                            {fields.map((field) => {
                              const isAlreadyMapped = mappings.some(
                                (m) => m.targetField === field.id && m.sourceField !== mapping.sourceField
                              )
                              return (
                                <SelectItem
                                  key={field.id}
                                  value={field.id}
                                  disabled={isAlreadyMapped}
                                >
                                  <div className="flex items-center gap-2">
                                    <span>{field.label}</span>
                                    {field.required && (
                                      <span className="text-destructive">*</span>
                                    )}
                                    {isAlreadyMapped && (
                                      <span className="text-xs text-muted-foreground">(mapped)</span>
                                    )}
                                  </div>
                                </SelectItem>
                              )
                            })}
                          </div>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Confidence Badge */}
                    <div className="w-16 flex-shrink-0">
                      {getConfidenceBadge(mapping.confidence)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev}>
          Back
        </Button>
        <Button onClick={handleContinue} disabled={!allRequiredMapped}>
          Continue to Validation
        </Button>
      </div>
    </div>
  )
}
