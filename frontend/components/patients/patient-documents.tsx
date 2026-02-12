"use client"

import React from "react"

import { Plus, FileText, Download, MoreHorizontal, Eye, ImageIcon, FileSpreadsheet } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Mock documents data
const mockDocuments = [
  {
    id: "d1",
    name: "MRI Scan Report - Lumbar Spine",
    type: "imaging" as const,
    fileType: "pdf",
    fileSize: "2.4 MB",
    uploadedBy: "Dr. Sarah Chen",
    uploadedAt: new Date("2024-01-18"),
  },
  {
    id: "d2",
    name: "Blood Work Results",
    type: "lab_result" as const,
    fileType: "pdf",
    fileSize: "156 KB",
    uploadedBy: "Lab Portal",
    uploadedAt: new Date("2024-01-15"),
  },
  {
    id: "d3",
    name: "Treatment Consent Form",
    type: "consent" as const,
    fileType: "pdf",
    fileSize: "89 KB",
    uploadedBy: "Dr. Sarah Chen",
    uploadedAt: new Date("2024-01-10"),
  },
  {
    id: "d4",
    name: "Insurance Authorization",
    type: "insurance" as const,
    fileType: "pdf",
    fileSize: "245 KB",
    uploadedBy: "Admin Staff",
    uploadedAt: new Date("2024-01-05"),
  },
  {
    id: "d5",
    name: "Referral Letter - Orthopedic",
    type: "referral" as const,
    fileType: "pdf",
    fileSize: "178 KB",
    uploadedBy: "Dr. Martin",
    uploadedAt: new Date("2023-12-20"),
  },
]

const documentTypeColors: Record<string, string> = {
  report: "bg-info/10 text-info",
  lab_result: "bg-accent/10 text-accent",
  imaging: "bg-chart-3/10 text-chart-3",
  prescription: "bg-success/10 text-success",
  referral: "bg-warning/10 text-warning",
  consent: "bg-secondary text-secondary-foreground",
  insurance: "bg-muted text-muted-foreground",
  imported: "bg-accent/10 text-accent",
  other: "bg-secondary text-secondary-foreground",
}

const fileTypeIcons: Record<string, React.ReactNode> = {
  pdf: <FileText className="size-4" />,
  jpg: <ImageIcon className="size-4" />,
  png: <ImageIcon className="size-4" />,
  xlsx: <FileSpreadsheet className="size-4" />,
}

interface PatientDocumentsProps {
  patientId: string
}

export function PatientDocuments({ patientId }: PatientDocumentsProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium">Documents</h2>
          <p className="text-sm text-muted-foreground">
            {mockDocuments.length} documents on file
          </p>
        </div>
        <Button>
          <Plus className="mr-2 size-4" />
          Upload Document
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40px]"></TableHead>
              <TableHead>Document Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Uploaded By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockDocuments.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell>
                  <div className="rounded bg-muted p-1.5 w-fit">
                    {fileTypeIcons[doc.fileType] || <FileText className="size-4" />}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-medium text-sm">{doc.name}</span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`text-xs capitalize ${documentTypeColors[doc.type]}`}
                  >
                    {doc.type.replace("_", " ")}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{doc.fileSize}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{doc.uploadedBy}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(doc.uploadedAt)}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="size-8">
                      <Eye className="size-4" />
                      <span className="sr-only">View</span>
                    </Button>
                    <Button variant="ghost" size="icon" className="size-8">
                      <Download className="size-4" />
                      <span className="sr-only">Download</span>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                          <span className="sr-only">More options</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View</DropdownMenuItem>
                        <DropdownMenuItem>Download</DropdownMenuItem>
                        <DropdownMenuItem>Rename</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
