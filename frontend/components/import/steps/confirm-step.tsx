"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, FileText, Users, AlertTriangle, GitMerge, Loader2, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import type { ImportData } from "../import-wizard"

interface ConfirmStepProps {
  importData: ImportData
  onPrev: () => void
}

export function ConfirmStep({ importData, onPrev }: ConfirmStepProps) {
  const [isImporting, setIsImporting] = useState(false)
  const [importProgress, setImportProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [importResults, setImportResults] = useState({
    created: 0,
    merged: 0,
    skipped: 0,
  })

  const recordsToCreate = importData.extractedData.length - 
    importData.duplicates.filter((d) => d.action === "skip" || d.action === "merge").length
  
  const recordsToMerge = importData.duplicates.filter((d) => d.action === "merge").length
  const recordsToSkip = importData.duplicates.filter((d) => d.action === "skip").length
  const warningCount = importData.validationErrors.filter((e) => e.severity === "warning").length

  const handleImport = async () => {
    setIsImporting(true)
    
    // Simulate import progress
    const totalSteps = importData.extractedData.length
    for (let i = 0; i <= totalSteps; i++) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      setImportProgress(Math.round((i / totalSteps) * 100))
    }

    // Set results
    setImportResults({
      created: recordsToCreate,
      merged: recordsToMerge,
      skipped: recordsToSkip,
    })
    
    setIsComplete(true)
    setIsImporting(false)
  }

  if (isComplete) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <div className="mx-auto w-fit rounded-full bg-success/10 p-4 mb-4">
            <CheckCircle2 className="size-12 text-success" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Import Complete!</h2>
          <p className="text-muted-foreground">
            Your patient records have been successfully imported.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-semibold text-success">{importResults.created}</p>
              <p className="text-sm text-muted-foreground">Patients Created</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-semibold text-info">{importResults.merged}</p>
              <p className="text-sm text-muted-foreground">Records Merged</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-semibold text-muted-foreground">{importResults.skipped}</p>
              <p className="text-sm text-muted-foreground">Skipped</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-muted/50">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <FileText className="size-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="font-medium">Original file attached</p>
                <p className="text-sm text-muted-foreground">
                  {importData.file?.name} has been saved with the imported records
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center gap-4">
          <Button variant="outline" asChild>
            <Link href="/patients/import">Import More</Link>
          </Button>
          <Button asChild>
            <Link href="/patients">View Patients</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (isImporting) {
    return (
      <div className="space-y-6 py-8">
        <div className="text-center">
          <Loader2 className="size-12 animate-spin text-accent mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Importing Records...</h2>
          <p className="text-muted-foreground">
            Please wait while we process your data
          </p>
        </div>

        <div className="max-w-md mx-auto space-y-2">
          <Progress value={importProgress} className="h-3" />
          <p className="text-center text-sm text-muted-foreground">
            {importProgress}% complete
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Import Summary</CardTitle>
          <CardDescription>Review the details before importing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <FileText className="size-5 text-muted-foreground" />
              <span>Source File</span>
            </div>
            <span className="font-medium">{importData.file?.name}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Users className="size-5 text-muted-foreground" />
              <span>Total Records</span>
            </div>
            <span className="font-medium">{importData.extractedData.length}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Check className="size-5 text-success" />
              <span>New Patients to Create</span>
            </div>
            <Badge className="bg-success/10 text-success">{recordsToCreate}</Badge>
          </div>
          {recordsToMerge > 0 && (
            <>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <GitMerge className="size-5 text-info" />
                  <span>Records to Merge</span>
                </div>
                <Badge className="bg-info/10 text-info">{recordsToMerge}</Badge>
              </div>
            </>
          )}
          {recordsToSkip > 0 && (
            <>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <span className="size-5 flex items-center justify-center text-muted-foreground">—</span>
                  <span>Records to Skip</span>
                </div>
                <Badge variant="secondary">{recordsToSkip}</Badge>
              </div>
            </>
          )}
          {warningCount > 0 && (
            <>
              <Separator />
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="size-5 text-warning" />
                  <span>Warnings</span>
                </div>
                <Badge className="bg-warning/10 text-warning">{warningCount}</Badge>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Field Mappings Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Field Mappings</CardTitle>
          <CardDescription>
            {importData.fieldMappings.filter((m) => m.targetField && m.targetField !== "__skip__").length} fields will be imported
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {importData.fieldMappings
              .filter((m) => m.targetField && m.targetField !== "__skip__")
              .map((mapping) => (
                <Badge key={mapping.sourceField} variant="outline">
                  {mapping.sourceField} → {mapping.targetField}
                </Badge>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Original File Note */}
      <Card className="bg-muted/50">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <FileText className="size-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="font-medium">Original file will be preserved</p>
              <p className="text-sm text-muted-foreground">
                The uploaded file will be attached to the imported patient records for reference.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev}>
          Back
        </Button>
        <Button onClick={handleImport}>
          <Check className="mr-2 size-4" />
          Import {recordsToCreate + recordsToMerge} Records
        </Button>
      </div>
    </div>
  )
}
