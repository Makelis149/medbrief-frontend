"use client"

import { useState } from "react"
import {
  Sparkles,
  Calendar,
  FileText,
  Clock,
  Download,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Activity,
  Pill,
  Stethoscope,
  TrendingUp,
  ArrowRight,
  X,
  RefreshCw,
  Filter,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"

interface AiSnapshotDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  patientId: string
  patientName: string
}

// Mock snapshot data
const mockSnapshotData = {
  generatedAt: new Date(),
  currentStatus: {
    summary: "Active patient with chronic lower back pain, currently in maintenance phase of physiotherapy treatment. Overall health status is stable with well-managed conditions.",
    riskLevel: "low" as const,
    lastVisit: new Date("2024-01-15"),
    nextAppointment: new Date("2024-02-01"),
    activeConditions: [
      { name: "Chronic Lower Back Pain", status: "managed", since: "2021" },
      { name: "Post-ACL Reconstruction", status: "recovered", since: "2019" },
    ],
    vitals: {
      lastRecorded: new Date("2024-01-15"),
      notes: "Within normal range",
    },
  },
  keyTimeline: [
    {
      date: new Date("2024-01-15"),
      type: "appointment",
      title: "Follow-up Consultation",
      summary: "Progress review for back pain management. Patient reports 60% improvement.",
      practitioner: "Dr. Martin",
    },
    {
      date: new Date("2024-01-08"),
      type: "note",
      title: "Exercise Program Update",
      summary: "Modified home exercise program - added core strengthening exercises.",
      practitioner: "Physio Team",
    },
    {
      date: new Date("2023-12-20"),
      type: "document",
      title: "MRI Results Reviewed",
      summary: "Lumbar MRI shows improvement. No surgical intervention required.",
      practitioner: "Dr. Martin",
    },
    {
      date: new Date("2023-11-15"),
      type: "appointment",
      title: "Initial Assessment",
      summary: "Comprehensive evaluation. Started physiotherapy protocol.",
      practitioner: "Dr. Martin",
    },
    {
      date: new Date("2019-06-10"),
      type: "note",
      title: "ACL Surgery Recovery Complete",
      summary: "Full recovery from ACL reconstruction. Cleared for normal activity.",
      practitioner: "Dr. Leclerc",
    },
  ],
  nextSteps: [
    {
      priority: "high",
      title: "Schedule 6-week follow-up",
      description: "Review progress on current treatment plan",
      dueDate: new Date("2024-02-15"),
    },
    {
      priority: "medium",
      title: "Request updated imaging",
      description: "Consider follow-up MRI if symptoms persist",
      dueDate: null,
    },
    {
      priority: "low",
      title: "Insurance renewal reminder",
      description: "Patient's insurance expires in 3 months",
      dueDate: new Date("2024-04-01"),
    },
  ],
  medications: [
    { name: "Ibuprofen 400mg", dosage: "PRN for pain", status: "active" },
    { name: "Vitamin D 1000IU", dosage: "Daily", status: "active" },
  ],
  allergies: ["Penicillin", "Latex"],
}

type DateRange = "all" | "1month" | "3months" | "6months" | "1year"
type DataSource = "appointments" | "notes" | "documents" | "medications"

export function AiSnapshotDialog({
  open,
  onOpenChange,
  patientId,
  patientName,
}: AiSnapshotDialogProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [snapshotGenerated, setSnapshotGenerated] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  
  // Filter options
  const [dateRange, setDateRange] = useState<DateRange>("6months")
  const [selectedSources, setSelectedSources] = useState<DataSource[]>([
    "appointments",
    "notes",
    "documents",
    "medications",
  ])
  const [filterOpen, setFilterOpen] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false)
      setSnapshotGenerated(true)
    }, 2500)
  }

  const handleExportPDF = () => {
    // In production, this would generate and download a PDF
    console.log("Exporting PDF for patient:", patientId)
  }

  const toggleSource = (source: DataSource) => {
    setSelectedSources((prev) =>
      prev.includes(source)
        ? prev.filter((s) => s !== source)
        : [...prev, source]
    )
  }

  const handleRegenerate = () => {
    setSnapshotGenerated(false)
    handleGenerate()
  }

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case "appointment":
        return <Calendar className="size-4" />
      case "note":
        return <FileText className="size-4" />
      case "document":
        return <Activity className="size-4" />
      default:
        return <Clock className="size-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20"
      case "medium":
        return "bg-warning/10 text-warning border-warning/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-accent/10 p-2">
                <Sparkles className="size-5 text-accent" />
              </div>
              <div>
                <DialogTitle className="text-xl">AI Patient Snapshot</DialogTitle>
                <DialogDescription>
                  AI-generated summary for {patientName}
                </DialogDescription>
              </div>
            </div>
            {snapshotGenerated && (
              <div className="flex items-center gap-2">
                <Popover open={filterOpen} onOpenChange={setFilterOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Filter className="mr-2 size-4" />
                      Filters
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80" align="end">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Date Range</Label>
                        <Select
                          value={dateRange}
                          onValueChange={(v) => setDateRange(v as DateRange)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1month">Last Month</SelectItem>
                            <SelectItem value="3months">Last 3 Months</SelectItem>
                            <SelectItem value="6months">Last 6 Months</SelectItem>
                            <SelectItem value="1year">Last Year</SelectItem>
                            <SelectItem value="all">All Time</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Separator />
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Include Sources</Label>
                        <div className="space-y-2">
                          {[
                            { id: "appointments", label: "Appointments" },
                            { id: "notes", label: "Clinical Notes" },
                            { id: "documents", label: "Documents" },
                            { id: "medications", label: "Medications" },
                          ].map((source) => (
                            <div key={source.id} className="flex items-center space-x-2">
                              <Checkbox
                                id={source.id}
                                checked={selectedSources.includes(source.id as DataSource)}
                                onCheckedChange={() => toggleSource(source.id as DataSource)}
                              />
                              <Label htmlFor={source.id} className="text-sm font-normal">
                                {source.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <Button
                        className="w-full"
                        size="sm"
                        onClick={() => {
                          setFilterOpen(false)
                          handleRegenerate()
                        }}
                      >
                        Apply & Regenerate
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
                <Button variant="outline" size="sm" onClick={handleRegenerate}>
                  <RefreshCw className="mr-2 size-4" />
                  Regenerate
                </Button>
                <Button size="sm" onClick={handleExportPDF}>
                  <Download className="mr-2 size-4" />
                  Export PDF
                </Button>
              </div>
            )}
          </div>
        </DialogHeader>

        {!snapshotGenerated && !isGenerating ? (
          // Initial state - configuration
          <div className="flex-1 flex flex-col items-center justify-center py-12 space-y-6">
            <div className="text-center space-y-2">
              <div className="mx-auto rounded-full bg-accent/10 p-4 w-fit">
                <Sparkles className="size-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Generate Patient Snapshot</h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Our AI will analyze {patientName}&apos;s medical history and generate a
                comprehensive summary including current status, key events, and recommended
                next steps.
              </p>
            </div>

            <Card className="w-full max-w-md">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Snapshot Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm">Date Range</Label>
                  <Select
                    value={dateRange}
                    onValueChange={(v) => setDateRange(v as DateRange)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1month">Last Month</SelectItem>
                      <SelectItem value="3months">Last 3 Months</SelectItem>
                      <SelectItem value="6months">Last 6 Months</SelectItem>
                      <SelectItem value="1year">Last Year</SelectItem>
                      <SelectItem value="all">All Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label className="text-sm">Include in Analysis</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "appointments", label: "Appointments", icon: Calendar },
                      { id: "notes", label: "Notes", icon: FileText },
                      { id: "documents", label: "Documents", icon: Activity },
                      { id: "medications", label: "Medications", icon: Pill },
                    ].map((source) => (
                      <div
                        key={source.id}
                        className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
                          selectedSources.includes(source.id as DataSource)
                            ? "border-accent bg-accent/5"
                            : "border-transparent bg-muted/50 hover:bg-muted"
                        }`}
                        onClick={() => toggleSource(source.id as DataSource)}
                      >
                        <Checkbox
                          checked={selectedSources.includes(source.id as DataSource)}
                          className="pointer-events-none"
                        />
                        <source.icon className="size-4 text-muted-foreground" />
                        <span className="text-sm">{source.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button size="lg" onClick={handleGenerate}>
              <Sparkles className="mr-2 size-4" />
              Generate Snapshot
            </Button>
          </div>
        ) : isGenerating ? (
          // Generating state
          <div className="flex-1 flex flex-col items-center justify-center py-12 space-y-6">
            <div className="relative">
              <div className="size-16 rounded-full border-4 border-accent/20 animate-pulse" />
              <Sparkles className="absolute inset-0 m-auto size-8 text-accent animate-pulse" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">Analyzing patient data...</h3>
              <p className="text-sm text-muted-foreground">
                Processing medical history and generating insights
              </p>
            </div>
            <div className="w-64 space-y-2">
              <Progress value={65} className="h-2" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Analyzing records</span>
                <span>65%</span>
              </div>
            </div>
          </div>
        ) : (
          // Snapshot generated - show results
          <div className="flex-1 overflow-hidden">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="next-steps">Next Steps</TabsTrigger>
              </TabsList>

              <ScrollArea className="flex-1 mt-4">
                {/* Overview Tab */}
                <TabsContent value="overview" className="mt-0 space-y-4">
                  {/* Current Status */}
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Stethoscope className="size-4 text-accent" />
                          Current Status
                        </CardTitle>
                        <Badge
                          variant="outline"
                          className={
                            mockSnapshotData.currentStatus.riskLevel === "low"
                              ? "bg-success/10 text-success border-success/20"
                              : mockSnapshotData.currentStatus.riskLevel === "medium"
                                ? "bg-warning/10 text-warning border-warning/20"
                                : "bg-destructive/10 text-destructive border-destructive/20"
                          }
                        >
                          {mockSnapshotData.currentStatus.riskLevel === "low" && (
                            <CheckCircle className="mr-1 size-3" />
                          )}
                          {mockSnapshotData.currentStatus.riskLevel === "medium" && (
                            <AlertTriangle className="mr-1 size-3" />
                          )}
                          {mockSnapshotData.currentStatus.riskLevel.charAt(0).toUpperCase() +
                            mockSnapshotData.currentStatus.riskLevel.slice(1)}{" "}
                          Risk
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {mockSnapshotData.currentStatus.summary}
                      </p>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Last Visit</p>
                          <p className="text-sm font-medium">
                            {mockSnapshotData.currentStatus.lastVisit.toLocaleDateString(
                              "en-US",
                              { month: "short", day: "numeric", year: "numeric" }
                            )}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Next Appointment</p>
                          <p className="text-sm font-medium">
                            {mockSnapshotData.currentStatus.nextAppointment.toLocaleDateString(
                              "en-US",
                              { month: "short", day: "numeric", year: "numeric" }
                            )}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Active Conditions & Medications */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <TrendingUp className="size-4 text-muted-foreground" />
                          Active Conditions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {mockSnapshotData.currentStatus.activeConditions.map((condition, idx) => (
                          <div key={idx} className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">{condition.name}</p>
                              <p className="text-xs text-muted-foreground">
                                Since {condition.since}
                              </p>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                condition.status === "managed"
                                  ? "bg-success/10 text-success"
                                  : condition.status === "recovered"
                                    ? "bg-muted text-muted-foreground"
                                    : ""
                              }
                            >
                              {condition.status}
                            </Badge>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Pill className="size-4 text-muted-foreground" />
                          Current Medications
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {mockSnapshotData.medications.map((med, idx) => (
                          <div key={idx} className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">{med.name}</p>
                              <p className="text-xs text-muted-foreground">{med.dosage}</p>
                            </div>
                            <Badge variant="outline" className="bg-accent/10 text-accent">
                              {med.status}
                            </Badge>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Allergies Alert */}
                  {mockSnapshotData.allergies.length > 0 && (
                    <Card className="border-destructive/30 bg-destructive/5">
                      <CardContent className="py-3">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="size-5 text-destructive" />
                          <div>
                            <p className="text-sm font-medium">Known Allergies</p>
                            <p className="text-sm text-muted-foreground">
                              {mockSnapshotData.allergies.join(", ")}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                {/* Timeline Tab */}
                <TabsContent value="timeline" className="mt-0">
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                    <div className="space-y-4">
                      {mockSnapshotData.keyTimeline.map((event, idx) => (
                        <div key={idx} className="relative pl-10">
                          <div className="absolute left-0 top-1 flex size-8 items-center justify-center rounded-full bg-background border">
                            {getTimelineIcon(event.type)}
                          </div>
                          <Card>
                            <CardContent className="py-3">
                              <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <p className="text-sm font-medium">{event.title}</p>
                                    <Badge variant="secondary" className="text-xs">
                                      {event.type}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">
                                    {event.summary}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {event.practitioner} •{" "}
                                    {event.date.toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    })}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* Next Steps Tab */}
                <TabsContent value="next-steps" className="mt-0 space-y-4">
                  <Card className="bg-accent/5 border-accent/20">
                    <CardContent className="py-3">
                      <div className="flex items-center gap-3">
                        <Sparkles className="size-5 text-accent" />
                        <p className="text-sm">
                          AI-recommended actions based on patient history and treatment patterns
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {mockSnapshotData.nextSteps.map((step, idx) => (
                    <Card key={idx}>
                      <CardContent className="py-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge
                                variant="outline"
                                className={getPriorityColor(step.priority)}
                              >
                                {step.priority}
                              </Badge>
                              <h4 className="text-sm font-medium">{step.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {step.description}
                            </p>
                            {step.dueDate && (
                              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                                <Clock className="size-3" />
                                Due by{" "}
                                {step.dueDate.toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </p>
                            )}
                          </div>
                          <Button variant="ghost" size="sm">
                            <ArrowRight className="size-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
