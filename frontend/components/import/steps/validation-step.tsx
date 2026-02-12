"use client"

import { useState, useEffect } from "react"
import { AlertCircle, AlertTriangle, Check, Users, UserPlus, GitMerge, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import type { ImportData, ValidationError, DuplicateMatch } from "../import-wizard"

// Enhanced duplicate detection logic
// Simulates matching against existing database records using:
// - Name similarity (Levenshtein distance)
// - Date of Birth exact match
// - Phone/Email partial match
interface DuplicateMatchDetails {
  field: string
  importValue: string
  existingValue: string
  matchType: "exact" | "partial" | "fuzzy"
  score: number
}

// Mock validation results
const mockValidationErrors: ValidationError[] = [
  {
    field: "dateOfBirth",
    message: "Invalid date format in row 2",
    severity: "error",
    rowIndex: 1,
  },
  {
    field: "phone",
    message: "Phone number may be incomplete in row 3",
    severity: "warning",
    rowIndex: 2,
  },
  {
    field: "email",
    message: "Email format looks unusual in row 4",
    severity: "warning",
    rowIndex: 3,
  },
]

// Enhanced mock duplicates with detailed matching info
const mockDuplicates: DuplicateMatch[] = [
  {
    rowIndex: 0,
    existingPatientId: "existing-p1",
    existingPatientName: "Jean Dupont",
    matchScore: 0.95,
    matchedFields: ["Full Name", "Date of Birth", "Email"],
    action: "merge",
  },
]

// Detailed match information for UI display
const mockDuplicateDetails: Record<number, DuplicateMatchDetails[]> = {
  0: [
    {
      field: "Full Name",
      importValue: "Jean Dupont",
      existingValue: "Jean Dupont",
      matchType: "exact",
      score: 1.0,
    },
    {
      field: "Date of Birth",
      importValue: "1985-03-15",
      existingValue: "1985-03-15",
      matchType: "exact",
      score: 1.0,
    },
    {
      field: "Email",
      importValue: "jean.dupont@email.com",
      existingValue: "jean.dupont@email.com",
      matchType: "exact",
      score: 1.0,
    },
    {
      field: "Phone",
      importValue: "+33 6 12 34 56 78",
      existingValue: "+33612345678",
      matchType: "partial",
      score: 0.85,
    },
  ],
}

interface ValidationStepProps {
  importData: ImportData
  updateImportData: (data: Partial<ImportData>) => void
  onNext: () => void
  onPrev: () => void
}

export function ValidationStep({
  importData,
  updateImportData,
  onNext,
  onPrev,
}: ValidationStepProps) {
  const [isValidating, setIsValidating] = useState(true)
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [duplicates, setDuplicates] = useState<DuplicateMatch[]>([])

  useEffect(() => {
    // Simulate validation
    const timer = setTimeout(() => {
      setErrors(mockValidationErrors)
      setDuplicates(mockDuplicates)
      setIsValidating(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const updateDuplicateAction = (rowIndex: number, action: DuplicateMatch["action"]) => {
    setDuplicates((prev) =>
      prev.map((d) => (d.rowIndex === rowIndex ? { ...d, action } : d))
    )
  }

  const errorCount = errors.filter((e) => e.severity === "error").length
  const warningCount = errors.filter((e) => e.severity === "warning").length
  const duplicateCount = duplicates.length

  const handleContinue = () => {
    updateImportData({
      validationErrors: errors,
      duplicates,
    })
    onNext()
  }

  if (isValidating) {
    return (
      <div className="flex flex-col items-center justify-center py-16 space-y-4">
        <div className="relative">
          <div className="size-12 rounded-full border-4 border-muted animate-pulse" />
          <Check className="absolute inset-0 m-auto size-6 text-accent animate-ping" />
        </div>
        <div className="text-center">
          <p className="text-lg font-medium">Validating data...</p>
          <p className="text-sm text-muted-foreground">
            Checking for errors and duplicates
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card className={errorCount > 0 ? "border-destructive/50" : ""}>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${errorCount > 0 ? "bg-destructive/10" : "bg-success/10"}`}>
                {errorCount > 0 ? (
                  <AlertCircle className="size-5 text-destructive" />
                ) : (
                  <Check className="size-5 text-success" />
                )}
              </div>
              <div>
                <p className="text-2xl font-semibold">{errorCount}</p>
                <p className="text-sm text-muted-foreground">Errors</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${warningCount > 0 ? "bg-warning/10" : "bg-muted"}`}>
                <AlertTriangle className={`size-5 ${warningCount > 0 ? "text-warning" : "text-muted-foreground"}`} />
              </div>
              <div>
                <p className="text-2xl font-semibold">{warningCount}</p>
                <p className="text-sm text-muted-foreground">Warnings</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${duplicateCount > 0 ? "bg-info/10" : "bg-muted"}`}>
                <Users className={`size-5 ${duplicateCount > 0 ? "text-info" : "text-muted-foreground"}`} />
              </div>
              <div>
                <p className="text-2xl font-semibold">{duplicateCount}</p>
                <p className="text-sm text-muted-foreground">Potential Duplicates</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Details Tabs */}
      <Tabs defaultValue={errorCount > 0 ? "errors" : "duplicates"}>
        <TabsList>
          <TabsTrigger value="errors" className="gap-2">
            Issues
            {(errorCount > 0 || warningCount > 0) && (
              <Badge variant="secondary" className="ml-1">
                {errorCount + warningCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="duplicates" className="gap-2">
            Duplicates
            {duplicateCount > 0 && (
              <Badge variant="secondary" className="ml-1">
                {duplicateCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="errors" className="mt-4 space-y-3">
          {errors.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <Check className="mx-auto size-8 text-success mb-2" />
                <p className="font-medium">No issues found</p>
                <p className="text-sm text-muted-foreground">
                  All data passed validation checks
                </p>
              </CardContent>
            </Card>
          ) : (
            errors.map((error, index) => (
              <Card
                key={index}
                className={error.severity === "error" ? "border-destructive/50" : "border-warning/50"}
              >
                <CardContent className="py-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 rounded-full p-1 ${
                        error.severity === "error"
                          ? "bg-destructive/10 text-destructive"
                          : "bg-warning/10 text-warning"
                      }`}
                    >
                      {error.severity === "error" ? (
                        <AlertCircle className="size-4" />
                      ) : (
                        <AlertTriangle className="size-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">{error.message}</p>
                        <Badge variant="outline" className="text-xs">
                          {error.field}
                        </Badge>
                      </div>
                      {error.rowIndex !== undefined && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Row {error.rowIndex + 1}
                        </p>
                      )}
                    </div>
                    <Button variant="ghost" size="sm">
                      Fix
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="duplicates" className="mt-4 space-y-3">
          {duplicates.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <UserPlus className="mx-auto size-8 text-success mb-2" />
                <p className="font-medium">No duplicates detected</p>
                <p className="text-sm text-muted-foreground">
                  All records appear to be new patients
                </p>
              </CardContent>
            </Card>
          ) : (
            duplicates.map((duplicate) => (
              <Card key={duplicate.rowIndex}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-10">
                        <AvatarFallback className="bg-info/10 text-info">
                          {duplicate.existingPatientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-base">
                          Possible match: {duplicate.existingPatientName}
                        </CardTitle>
                        <CardDescription>
                          {Math.round(duplicate.matchScore * 100)}% match • Row{" "}
                          {duplicate.rowIndex + 1}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline">
                      Matched: {duplicate.matchedFields.join(", ")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Separator className="mb-4" />
                  <RadioGroup
                    value={duplicate.action}
                    onValueChange={(value) =>
                      updateDuplicateAction(duplicate.rowIndex, value as DuplicateMatch["action"])
                    }
                    className="grid grid-cols-3 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="skip" id={`skip-${duplicate.rowIndex}`} className="peer sr-only" />
                      <Label
                        htmlFor={`skip-${duplicate.rowIndex}`}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-accent cursor-pointer"
                      >
                        <X className="mb-2 size-5" />
                        <span className="font-medium">Skip</span>
                        <span className="text-xs text-muted-foreground text-center">
                          Don&apos;t import this record
                        </span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="merge" id={`merge-${duplicate.rowIndex}`} className="peer sr-only" />
                      <Label
                        htmlFor={`merge-${duplicate.rowIndex}`}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-accent cursor-pointer"
                      >
                        <GitMerge className="mb-2 size-5" />
                        <span className="font-medium">Merge</span>
                        <span className="text-xs text-muted-foreground text-center">
                          Update existing patient
                        </span>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="create_new" id={`new-${duplicate.rowIndex}`} className="peer sr-only" />
                      <Label
                        htmlFor={`new-${duplicate.rowIndex}`}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-accent cursor-pointer"
                      >
                        <UserPlus className="mb-2 size-5" />
                        <span className="font-medium">Create New</span>
                        <span className="text-xs text-muted-foreground text-center">
                          Import as new patient
                        </span>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev}>
          Back
        </Button>
        <Button onClick={handleContinue} disabled={errorCount > 0}>
          {errorCount > 0 ? "Fix errors to continue" : "Continue to Confirm"}
        </Button>
      </div>
    </div>
  )
}
