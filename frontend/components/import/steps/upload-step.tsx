"use client"

import React from "react"

import { useState, useCallback } from "react"
import { Upload, FileText, FileSpreadsheet, ImageIcon, X, AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { ImportData } from "../import-wizard"

const fileTypes = [
  {
    id: "pdf",
    name: "PDF Document",
    icon: FileText,
    extensions: [".pdf"],
    description: "Import from scanned or digital PDF files",
  },
  {
    id: "excel",
    name: "Excel / CSV",
    icon: FileSpreadsheet,
    extensions: [".xlsx", ".xls", ".csv"],
    description: "Import from spreadsheet files",
  },
  {
    id: "openoffice",
    name: "OpenOffice",
    icon: FileSpreadsheet,
    extensions: [".ods", ".odt"],
    description: "Import from OpenOffice formats",
  },
  {
    id: "image",
    name: "Image / Scan",
    icon: ImageIcon,
    extensions: [".jpg", ".jpeg", ".png", ".tiff"],
    description: "Import from scanned documents",
  },
] as const

interface UploadStepProps {
  importData: ImportData
  updateImportData: (data: Partial<ImportData>) => void
  onNext: () => void
}

export function UploadStep({ importData, updateImportData, onNext }: UploadStepProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileSelect = useCallback(
    (file: File) => {
      setError(null)
      const extension = `.${file.name.split(".").pop()?.toLowerCase()}`
      
      let detectedType: ImportData["fileType"] = null
      for (const type of fileTypes) {
        if (type.extensions.includes(extension)) {
          detectedType = type.id
          break
        }
      }

      if (!detectedType) {
        setError("Unsupported file type. Please upload a PDF, Excel, OpenOffice, or image file.")
        return
      }

      updateImportData({
        file,
        fileType: detectedType,
      })
    },
    [updateImportData]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      
      const file = e.dataTransfer.files[0]
      if (file) {
        handleFileSelect(file)
      }
    },
    [handleFileSelect]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const removeFile = () => {
    updateImportData({
      file: null,
      fileType: null,
    })
  }

  const handleContinue = () => {
    if (!importData.file) {
      setError("Please select a file to continue")
      return
    }
    onNext()
  }

  const selectedTypeInfo = importData.fileType
    ? fileTypes.find((t) => t.id === importData.fileType)
    : null

  return (
    <div className="space-y-6">
      {/* File Type Selection */}
      <div className="space-y-3">
        <p className="text-sm font-medium">Supported file types</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {fileTypes.map((type) => (
            <Card
              key={type.id}
              className={`cursor-pointer transition-all hover:border-accent ${
                importData.fileType === type.id ? "border-accent bg-accent/5" : ""
              }`}
            >
              <CardContent className="p-4 text-center">
                <type.icon className="size-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm font-medium">{type.name}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {type.extensions.join(", ")}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Upload Area */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative rounded-lg border-2 border-dashed p-12 text-center transition-colors ${
          isDragging
            ? "border-accent bg-accent/5"
            : "border-muted-foreground/25 hover:border-accent/50"
        }`}
      >
        <input
          type="file"
          accept=".pdf,.xlsx,.xls,.csv,.ods,.odt,.jpg,.jpeg,.png,.tiff"
          onChange={handleFileInputChange}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
        <div className="space-y-4">
          <div className="mx-auto w-fit rounded-full bg-muted p-4">
            <Upload className="size-8 text-muted-foreground" />
          </div>
          <div>
            <p className="text-lg font-medium">
              {isDragging ? "Drop your file here" : "Drag and drop your file here"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              or click to browse from your computer
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            Maximum file size: 10MB
          </p>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Selected File */}
      {importData.file && (
        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {selectedTypeInfo && (
                  <div className="rounded-lg bg-background p-2">
                    <selectedTypeInfo.icon className="size-6 text-accent" />
                  </div>
                )}
                <div>
                  <p className="font-medium">{importData.file.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-muted-foreground">
                      {(importData.file.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                    {selectedTypeInfo && (
                      <Badge variant="outline" className="text-xs">
                        {selectedTypeInfo.name}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={removeFile}
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="size-4" />
                <span className="sr-only">Remove file</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex justify-end">
        <Button onClick={handleContinue} disabled={!importData.file}>
          Continue
        </Button>
      </div>
    </div>
  )
}
