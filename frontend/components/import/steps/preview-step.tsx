"use client"

import { useEffect, useState, useCallback } from "react"
import {
  Loader2,
  FileText,
  Table as TableIcon,
  Eye,
  Edit2,
  Check,
  X,
  AlertCircle,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import type { ImportData } from "../import-wizard"

// Field confidence data - simulates OCR/AI extraction confidence
interface FieldConfidence {
  field: string
  confidence: number
  originalValue: string
  suggestedCorrections?: string[]
}

// Mock extracted data with confidence scores
const mockExtractedDataWithConfidence: Array<{
  data: Record<string, string>
  fieldConfidence: Record<string, FieldConfidence>
}> = [
  {
    data: {
      "Full Name": "Jean Dupont",
      "Date of Birth": "1985-03-15",
      Email: "jean.dupont@email.com",
      Phone: "+33 6 12 34 56 78",
      Address: "123 Rue de la Paix, 75001 Paris",
      "Insurance ID": "AXA-2024-123456",
      Allergies: "Penicillin, Latex",
      Notes: "Previous knee surgery 2019",
    },
    fieldConfidence: {
      "Full Name": { field: "Full Name", confidence: 0.98, originalValue: "Jean Dupont" },
      "Date of Birth": { field: "Date of Birth", confidence: 0.95, originalValue: "1985-03-15" },
      Email: { field: "Email", confidence: 0.99, originalValue: "jean.dupont@email.com" },
      Phone: { field: "Phone", confidence: 0.92, originalValue: "+33 6 12 34 56 78" },
      Address: { field: "Address", confidence: 0.88, originalValue: "123 Rue de la Paix, 75001 Paris" },
      "Insurance ID": { field: "Insurance ID", confidence: 0.97, originalValue: "AXA-2024-123456" },
      Allergies: { field: "Allergies", confidence: 0.85, originalValue: "Penicillin, Latex" },
      Notes: { field: "Notes", confidence: 0.78, originalValue: "Previous knee surgery 2019" },
    },
  },
  {
    data: {
      "Full Name": "Marie Lambert",
      "Date of Birth": "1992-07-22",
      Email: "marie.lambert@email.com",
      Phone: "+33 6 98 76 54 32",
      Address: "45 Avenue des Champs, 75008 Paris",
      "Insurance ID": "MGEN-2024-789012",
      Allergies: "",
      Notes: "New patient referral",
    },
    fieldConfidence: {
      "Full Name": { field: "Full Name", confidence: 0.96, originalValue: "Marie Lambert" },
      "Date of Birth": { field: "Date of Birth", confidence: 0.94, originalValue: "1992-07-22" },
      Email: { field: "Email", confidence: 0.99, originalValue: "marie.lambert@email.com" },
      Phone: { field: "Phone", confidence: 0.91, originalValue: "+33 6 98 76 54 32" },
      Address: { field: "Address", confidence: 0.87, originalValue: "45 Avenue des Champs, 75008 Paris" },
      "Insurance ID": { field: "Insurance ID", confidence: 0.65, originalValue: "MGEN-2024-789012", suggestedCorrections: ["MGEN-2024-789012", "MGEN-2024-789O12"] },
      Allergies: { field: "Allergies", confidence: 1.0, originalValue: "" },
      Notes: { field: "Notes", confidence: 0.82, originalValue: "New patient referral" },
    },
  },
  {
    data: {
      "Full Name": "Thomas Martin",
      "Date of Birth": "1978-11-08",
      Email: "thomas.martin@email.com",
      Phone: "+33 6 11 22 33 44",
      Address: "78 Boulevard Haussmann, 75009 Paris",
      "Insurance ID": "CPAM-2024-345678",
      Allergies: "Aspirin",
      Notes: "Chronic back pain",
    },
    fieldConfidence: {
      "Full Name": { field: "Full Name", confidence: 0.72, originalValue: "Thomas Martin", suggestedCorrections: ["Thomas Martin", "Thomas Martín", "Tomas Martin"] },
      "Date of Birth": { field: "Date of Birth", confidence: 0.58, originalValue: "1978-11-08", suggestedCorrections: ["1978-11-08", "1978-11-18", "1978-01-08"] },
      Email: { field: "Email", confidence: 0.99, originalValue: "thomas.martin@email.com" },
      Phone: { field: "Phone", confidence: 0.89, originalValue: "+33 6 11 22 33 44" },
      Address: { field: "Address", confidence: 0.92, originalValue: "78 Boulevard Haussmann, 75009 Paris" },
      "Insurance ID": { field: "Insurance ID", confidence: 0.95, originalValue: "CPAM-2024-345678" },
      Allergies: { field: "Allergies", confidence: 0.45, originalValue: "Aspirin", suggestedCorrections: ["Aspirin", "Asparine", "ASA"] },
      Notes: { field: "Notes", confidence: 0.76, originalValue: "Chronic back pain" },
    },
  },
  {
    data: {
      "Full Name": "Sophie Bernard",
      "Date of Birth": "1995-02-28",
      Email: "sophie.bernard@email.com",
      Phone: "+33 6 55 66 77 88",
      Address: "12 Rue du Commerce, 75015 Paris",
      "Insurance ID": "MMA-2024-901234",
      Allergies: "",
      Notes: "",
    },
    fieldConfidence: {
      "Full Name": { field: "Full Name", confidence: 0.97, originalValue: "Sophie Bernard" },
      "Date of Birth": { field: "Date of Birth", confidence: 0.93, originalValue: "1995-02-28" },
      Email: { field: "Email", confidence: 0.98, originalValue: "sophie.bernard@email.com" },
      Phone: { field: "Phone", confidence: 0.94, originalValue: "+33 6 55 66 77 88" },
      Address: { field: "Address", confidence: 0.91, originalValue: "12 Rue du Commerce, 75015 Paris" },
      "Insurance ID": { field: "Insurance ID", confidence: 0.96, originalValue: "MMA-2024-901234" },
      Allergies: { field: "Allergies", confidence: 1.0, originalValue: "" },
      Notes: { field: "Notes", confidence: 1.0, originalValue: "" },
    },
  },
]

const mockExtractedText = `PATIENT RECORDS EXPORT
========================

Patient 1:
Name: Jean Dupont
DOB: March 15, 1985
Contact: jean.dupont@email.com, +33 6 12 34 56 78
Address: 123 Rue de la Paix, 75001 Paris
Insurance: AXA-2024-123456
Known Allergies: Penicillin, Latex
Clinical Notes: Previous knee surgery 2019

Patient 2:
Name: Marie Lambert
DOB: July 22, 1992
Contact: marie.lambert@email.com, +33 6 98 76 54 32
Address: 45 Avenue des Champs, 75008 Paris
Insurance: MGEN-2024-789012
Known Allergies: None
Clinical Notes: New patient referral from Dr. Martin

...`

const mockExtractedData = mockExtractedDataWithConfidence.map(item => item.data);

interface PreviewStepProps {
  importData: ImportData
  updateImportData: (data: Partial<ImportData>) => void
  onNext: () => void
  onPrev: () => void
}

// Confidence indicator component
function ConfidenceIndicator({ confidence }: { confidence: number }) {
  const getConfidenceColor = (conf: number) => {
    if (conf >= 0.9) return "bg-success"
    if (conf >= 0.7) return "bg-warning"
    return "bg-destructive"
  }

  const getConfidenceLabel = (conf: number) => {
    if (conf >= 0.9) return "High"
    if (conf >= 0.7) return "Medium"
    return "Low"
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-1.5">
            <div className={`size-2 rounded-full ${getConfidenceColor(confidence)}`} />
            <span className="text-xs text-muted-foreground">
              {Math.round(confidence * 100)}%
            </span>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{getConfidenceLabel(confidence)} confidence extraction</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

// Editable cell component with confidence and suggestions
function EditableCell({
  value,
  confidence,
  suggestedCorrections,
  onValueChange,
}: {
  value: string
  confidence: number
  suggestedCorrections?: string[]
  onValueChange: (newValue: string) => void
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)
  const [popoverOpen, setPopoverOpen] = useState(false)

  const handleSave = () => {
    onValueChange(editValue)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditValue(value)
    setIsEditing(false)
  }

  const handleSuggestionSelect = (suggestion: string) => {
    onValueChange(suggestion)
    setEditValue(suggestion)
    setPopoverOpen(false)
  }

  const showWarning = confidence < 0.7

  if (isEditing) {
    return (
      <div className="flex items-center gap-1">
        <Input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="h-7 text-sm min-w-[120px]"
          autoFocus
        />
        <Button variant="ghost" size="icon" className="size-6" onClick={handleSave}>
          <Check className="size-3" />
        </Button>
        <Button variant="ghost" size="icon" className="size-6" onClick={handleCancel}>
          <X className="size-3" />
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 group">
      <div className="flex-1 flex items-center gap-2">
        {showWarning && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <AlertCircle className="size-3.5 text-warning flex-shrink-0" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Low confidence - verify this value</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        <span className={`line-clamp-1 ${showWarning ? "text-warning" : ""}`}>
          {value || "—"}
        </span>
        <ConfidenceIndicator confidence={confidence} />
      </div>
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="size-6"
          onClick={() => setIsEditing(true)}
        >
          <Edit2 className="size-3" />
        </Button>
        {suggestedCorrections && suggestedCorrections.length > 1 && (
          <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="size-6">
                <Sparkles className="size-3" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2" align="start">
              <p className="text-xs text-muted-foreground mb-2 px-2">Suggested corrections:</p>
              <div className="space-y-1">
                {suggestedCorrections.map((suggestion, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-sm"
                    onClick={() => handleSuggestionSelect(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </div>
  )
}

export function PreviewStep({
  importData,
  updateImportData,
  onNext,
  onPrev,
}: PreviewStepProps) {
  const [isProcessing, setIsProcessing] = useState(true)
  const [previewMode, setPreviewMode] = useState<"table" | "raw">("table")
  const [localData, setLocalData] = useState(mockExtractedDataWithConfidence)

  useEffect(() => {
    // Simulate file processing with AI extraction
    const timer = setTimeout(() => {
      updateImportData({
        extractedData: mockExtractedData,
        extractedText: mockExtractedText,
      })
      setIsProcessing(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [updateImportData])

  const handleCellChange = useCallback((rowIndex: number, field: string, newValue: string) => {
    setLocalData((prev) => {
      const updated = [...prev]
      updated[rowIndex] = {
        ...updated[rowIndex],
        data: {
          ...updated[rowIndex].data,
          [field]: newValue,
        },
        fieldConfidence: {
          ...updated[rowIndex].fieldConfidence,
          [field]: {
            ...updated[rowIndex].fieldConfidence[field],
            confidence: 1.0, // User-corrected values have 100% confidence
          },
        },
      }
      return updated
    })
    // Also update the parent data
    updateImportData({
      extractedData: localData.map((item) => item.data),
    })
  }, [localData, updateImportData])

  // Calculate overall extraction quality
  const calculateOverallConfidence = () => {
    let total = 0
    let count = 0
    localData.forEach((row) => {
      Object.values(row.fieldConfidence).forEach((fc) => {
        total += fc.confidence
        count++
      })
    })
    return count > 0 ? total / count : 0
  }

  const lowConfidenceCount = localData.reduce((acc, row) => {
    return acc + Object.values(row.fieldConfidence).filter((fc) => fc.confidence < 0.7).length
  }, 0)

  if (isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center py-16 space-y-4">
        <div className="relative">
          <Loader2 className="size-12 animate-spin text-accent" />
          <Sparkles className="size-5 text-accent absolute -top-1 -right-1" />
        </div>
        <div className="text-center">
          <p className="text-lg font-medium">AI extracting data...</p>
          <p className="text-sm text-muted-foreground">
            Analyzing {importData.file?.name}
          </p>
        </div>
        <Progress value={65} className="w-48 h-2" />
      </div>
    )
  }

  const columns = localData.length > 0 ? Object.keys(localData[0].data) : []
  const overallConfidence = calculateOverallConfidence()

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-accent/10 p-2">
                <TableIcon className="size-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{localData.length}</p>
                <p className="text-sm text-muted-foreground">Records found</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-muted p-2">
                <FileText className="size-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{columns.length}</p>
                <p className="text-sm text-muted-foreground">Fields detected</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-success/10 p-2">
                <Sparkles className="size-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{Math.round(overallConfidence * 100)}%</p>
                <p className="text-sm text-muted-foreground">Avg. confidence</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className={lowConfidenceCount > 0 ? "border-warning/50" : ""}>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${lowConfidenceCount > 0 ? "bg-warning/10" : "bg-muted"}`}>
                <AlertCircle className={`size-5 ${lowConfidenceCount > 0 ? "text-warning" : "text-muted-foreground"}`} />
              </div>
              <div>
                <p className="text-2xl font-semibold">{lowConfidenceCount}</p>
                <p className="text-sm text-muted-foreground">Need review</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Confidence Alert */}
      {lowConfidenceCount > 0 && (
        <Card className="border-warning/50 bg-warning/5">
          <CardContent className="py-3">
            <div className="flex items-center gap-3">
              <AlertCircle className="size-5 text-warning" />
              <div className="flex-1">
                <p className="text-sm font-medium">Some fields need your attention</p>
                <p className="text-xs text-muted-foreground">
                  {lowConfidenceCount} field(s) have low confidence scores. Click to edit or select suggested corrections.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preview Tabs */}
      <Tabs value={previewMode} onValueChange={(v) => setPreviewMode(v as "table" | "raw")}>
        <TabsList>
          <TabsTrigger value="table">
            <TableIcon className="mr-2 size-4" />
            Table View
          </TabsTrigger>
          <TabsTrigger value="raw">
            <Eye className="mr-2 size-4" />
            Raw Text
          </TabsTrigger>
        </TabsList>

        <TabsContent value="table" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>
                Click on any cell to edit. Fields with low confidence are highlighted in yellow.
              </CardDescription>
            </CardHeader>
            <ScrollArea className="w-full">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    {columns.map((col) => (
                      <TableHead key={col} className="min-w-[180px]">
                        {col}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {localData.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      <TableCell className="font-medium text-muted-foreground">
                        {rowIndex + 1}
                      </TableCell>
                      {columns.map((col) => {
                        const fieldConf = row.fieldConfidence[col]
                        return (
                          <TableCell key={col} className="p-2">
                            <EditableCell
                              value={row.data[col]}
                              confidence={fieldConf?.confidence ?? 1}
                              suggestedCorrections={fieldConf?.suggestedCorrections}
                              onValueChange={(newValue) => handleCellChange(rowIndex, col, newValue)}
                            />
                          </TableCell>
                        )
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </Card>
        </TabsContent>

        <TabsContent value="raw" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <ScrollArea className="h-[400px]">
                <pre className="p-4 text-sm font-mono whitespace-pre-wrap">
                  {importData.extractedText}
                </pre>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Legend */}
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-success" />
          <span className="text-muted-foreground">High confidence (90%+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-warning" />
          <span className="text-muted-foreground">Medium (70-89%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-destructive" />
          <span className="text-muted-foreground">Low ({"<"}70%)</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev}>
          Back
        </Button>
        <Button onClick={onNext}>Continue to Field Mapping</Button>
      </div>
    </div>
  )
}
