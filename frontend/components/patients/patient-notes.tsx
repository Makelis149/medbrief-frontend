"use client"

import Link from "next/link"
import { Plus, FileText, MoreHorizontal, Clock, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Mock notes data
const mockNotes = [
  {
    id: "n1",
    type: "consultation" as const,
    title: "Initial Assessment",
    date: new Date("2024-01-20"),
    practitioner: "Dr. Sarah Chen",
    preview:
      "Patient presents with chronic lower back pain radiating to left leg. Pain level 6/10. Limited ROM in lumbar spine...",
    isPrivate: false,
  },
  {
    id: "n2",
    type: "follow_up" as const,
    title: "Follow-up Session",
    date: new Date("2024-01-15"),
    practitioner: "Dr. Sarah Chen",
    preview:
      "Patient reports 40% improvement in pain levels. Continuing with prescribed exercises. Added new stretching protocol...",
    isPrivate: false,
  },
  {
    id: "n3",
    type: "treatment" as const,
    title: "Treatment Session - Manual Therapy",
    date: new Date("2024-01-10"),
    practitioner: "Dr. Sarah Chen",
    preview:
      "Performed soft tissue mobilization on lumbar paraspinals. Joint mobilization L4-L5. Patient tolerated well...",
    isPrivate: false,
  },
  {
    id: "n4",
    type: "assessment" as const,
    title: "Progress Assessment",
    date: new Date("2024-01-05"),
    practitioner: "Dr. Sarah Chen",
    preview:
      "Re-evaluation after 4 weeks of treatment. Objective improvements noted in flexion ROM and strength testing...",
    isPrivate: true,
  },
]

const noteTypeColors: Record<string, string> = {
  consultation: "bg-info/10 text-info",
  follow_up: "bg-accent/10 text-accent",
  treatment: "bg-success/10 text-success",
  assessment: "bg-warning/10 text-warning",
  discharge: "bg-muted text-muted-foreground",
  other: "bg-secondary text-secondary-foreground",
}

interface PatientNotesProps {
  patientId: string
}

export function PatientNotes({ patientId }: PatientNotesProps) {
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
          <h2 className="text-lg font-medium">Clinical Notes</h2>
          <p className="text-sm text-muted-foreground">
            {mockNotes.length} notes on file
          </p>
        </div>
        <Button asChild>
          <Link href={`/notes/new?patientId=${patientId}`}>
            <Plus className="mr-2 size-4" />
            Add Note
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {mockNotes.map((note) => (
          <Card key={note.id} className="transition-colors hover:bg-muted/50">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-muted p-2">
                    <FileText className="size-4 text-muted-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-base">
                      <Link
                        href={`/notes/${note.id}`}
                        className="hover:underline"
                      >
                        {note.title}
                      </Link>
                    </CardTitle>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" />
                        {formatDate(note.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="size-3" />
                        {note.practitioner}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={`text-xs capitalize ${noteTypeColors[note.type]}`}
                  >
                    {note.type.replace("_", " ")}
                  </Badge>
                  {note.isPrivate && (
                    <Badge variant="outline" className="text-xs">
                      Private
                    </Badge>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontal className="size-4" />
                        <span className="sr-only">More options</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/notes/${note.id}`}>View Note</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Export PDF</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {note.preview}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
