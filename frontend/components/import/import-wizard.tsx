"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { UploadStep } from "./steps/upload-step"
import { PreviewStep } from "./steps/preview-step"
import { MappingStep } from "./steps/mapping-step"
import { ValidationStep } from "./steps/validation-step"
import { ConfirmStep } from "./steps/confirm-step"

export type ImportStep = "upload" | "preview" | "mapping" | "validation" | "confirm"

export interface ImportData {
  file: File | null
  fileType: "pdf" | "excel" | "openoffice" | "image" | null
  extractedData: Record<string, unknown>[]
  extractedText: string
  fieldMappings: FieldMapping[]
  validationErrors: ValidationError[]
  duplicates: DuplicateMatch[]
}

export interface FieldMapping {
  sourceField: string
  targetField: string
  confidence: number
  isCustomField: boolean
}

export interface ValidationError {
  field: string
  message: string
  severity: "error" | "warning"
  rowIndex?: number
}

export interface DuplicateMatch {
  rowIndex: number
  existingPatientId: string
  existingPatientName: string
  matchScore: number
  matchedFields: string[]
  action: "skip" | "merge" | "create_new"
}

const steps: { id: ImportStep; title: string; description: string }[] = [
  {
    id: "upload",
    title: "Upload File",
    description: "Select your patient data file",
  },
  {
    id: "preview",
    title: "Preview Data",
    description: "Review extracted information",
  },
  {
    id: "mapping",
    title: "Map Fields",
    description: "Match columns to patient fields",
  },
  {
    id: "validation",
    title: "Validate",
    description: "Review and fix issues",
  },
  {
    id: "confirm",
    title: "Confirm",
    description: "Review and import",
  },
]

const initialImportData: ImportData = {
  file: null,
  fileType: null,
  extractedData: [],
  extractedText: "",
  fieldMappings: [],
  validationErrors: [],
  duplicates: [],
}

export function ImportWizard() {
  const [currentStep, setCurrentStep] = useState<ImportStep>("upload")
  const [importData, setImportData] = useState<ImportData>(initialImportData)

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)
  const progress = ((currentStepIndex + 1) / steps.length) * 100

  const goToStep = (step: ImportStep) => {
    setCurrentStep(step)
  }

  const nextStep = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id)
    }
  }

  const prevStep = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id)
    }
  }

  const updateImportData = (data: Partial<ImportData>) => {
    setImportData((prev) => ({ ...prev, ...data }))
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/patients">
            <ArrowLeft className="size-4" />
            <span className="sr-only">Back to patients</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Import Patient Data</h1>
          <p className="text-muted-foreground">
            Import existing patient records from external files
          </p>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between">
              {steps.map((step, index) => {
                const isCompleted = index < currentStepIndex
                const isCurrent = step.id === currentStep

                return (
                  <button
                    key={step.id}
                    onClick={() => isCompleted && goToStep(step.id)}
                    disabled={!isCompleted && !isCurrent}
                    className={`flex flex-col items-center gap-2 text-center transition-colors ${
                      isCompleted
                        ? "cursor-pointer text-accent"
                        : isCurrent
                          ? "text-foreground"
                          : "text-muted-foreground cursor-not-allowed"
                    }`}
                  >
                    <div
                      className={`flex size-8 items-center justify-center rounded-full border-2 text-sm font-medium ${
                        isCompleted
                          ? "border-accent bg-accent text-accent-foreground"
                          : isCurrent
                            ? "border-accent bg-background"
                            : "border-muted bg-background"
                      }`}
                    >
                      {isCompleted ? <Check className="size-4" /> : index + 1}
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-medium">{step.title}</p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStepIndex].title}</CardTitle>
          <CardDescription>{steps[currentStepIndex].description}</CardDescription>
        </CardHeader>
        <CardContent>
          {currentStep === "upload" && (
            <UploadStep
              importData={importData}
              updateImportData={updateImportData}
              onNext={nextStep}
            />
          )}
          {currentStep === "preview" && (
            <PreviewStep
              importData={importData}
              updateImportData={updateImportData}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}
          {currentStep === "mapping" && (
            <MappingStep
              importData={importData}
              updateImportData={updateImportData}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}
          {currentStep === "validation" && (
            <ValidationStep
              importData={importData}
              updateImportData={updateImportData}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}
          {currentStep === "confirm" && (
            <ConfirmStep
              importData={importData}
              onPrev={prevStep}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
