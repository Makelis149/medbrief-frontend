"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Calendar,
  Clock,
  Users,
  FileText,
  Plus,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  UserPlus,
  Upload,
} from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { TodaySchedule } from "./today-schedule"
import { QuickStats } from "./quick-stats"

// Mock data for demonstration
const alerts = [
  {
    id: "1",
    type: "warning" as const,
    title: "Patient follow-up overdue",
    description: "Jean Dupont - Last visit 45 days ago",
    patientId: "p1",
  },
  {
    id: "2",
    type: "info" as const,
    title: "New lab results available",
    description: "Marie Lambert - Blood work completed",
    patientId: "p2",
  },
  {
    id: "3",
    type: "success" as const,
    title: "Treatment plan completed",
    description: "Thomas Martin - 8-week program finished",
    patientId: "p3",
  },
]

const recentPatients = [
  { id: "p1", name: "Jean Dupont", lastVisit: "Today, 9:00 AM", type: "Follow-up" },
  { id: "p2", name: "Marie Lambert", lastVisit: "Today, 10:30 AM", type: "Consultation" },
  { id: "p3", name: "Thomas Martin", lastVisit: "Yesterday", type: "Treatment" },
  { id: "p4", name: "Sophie Bernard", lastVisit: "2 days ago", type: "Assessment" },
]

export function DashboardContent() {
  const [currentDate] = useState(new Date())

  const quickActions = [
    {
      icon: UserPlus,
      label: "New Patient",
      href: "/patients/new",
      variant: "default" as const,
    },
    {
      icon: Calendar,
      label: "Schedule",
      href: "/calendar",
      variant: "outline" as const,
    },
    {
      icon: FileText,
      label: "New Note",
      href: "/notes/new",
      variant: "outline" as const,
    },
    {
      icon: Upload,
      label: "Import Data",
      href: "/patients/import",
      variant: "outline" as const,
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-balance">
            Good {getGreeting()}, Dr. Chen
          </h1>
          <p className="text-muted-foreground">
            {currentDate.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action) => (
            <Button key={action.label} variant={action.variant} size="sm" asChild>
              <Link href={action.href}>
                <action.icon className="mr-2 size-4" />
                {action.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <QuickStats />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Schedule - Takes up 2 columns */}
        <div className="lg:col-span-2">
          <TodaySchedule />
        </div>

        {/* Alerts & Notifications */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium">Alerts</CardTitle>
                <Badge variant="secondary" className="font-normal">
                  {alerts.length} new
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((alert) => (
                <Link
                  key={alert.id}
                  href={`/patients/${alert.patientId}`}
                  className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
                >
                  <div
                    className={`mt-0.5 rounded-full p-1 ${
                      alert.type === "warning"
                        ? "bg-warning/10 text-warning"
                        : alert.type === "success"
                          ? "bg-success/10 text-success"
                          : "bg-info/10 text-info"
                    }`}
                  >
                    {alert.type === "warning" ? (
                      <AlertCircle className="size-4" />
                    ) : alert.type === "success" ? (
                      <CheckCircle2 className="size-4" />
                    ) : (
                      <FileText className="size-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-tight">{alert.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{alert.description}</p>
                  </div>
                </Link>
              ))}
              <Button variant="ghost" size="sm" className="w-full" asChild>
                <Link href="/alerts">
                  View all alerts
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Patients */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium">t("dashboard.alerts.recentPatientsTitle")</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/patients">
                    View all
                    <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[220px]">
                <div className="space-y-2">
                  {recentPatients.map((patient) => (
                    <Link
                      key={patient.id}
                      href={`/patients/${patient.id}`}
                      className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
                    >
                      <Avatar className="size-9">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                          {patient.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-tight">{patient.name}</p>
                        <p className="text-xs text-muted-foreground">{patient.lastVisit}</p>
                      </div>
                      <Badge variant="outline" className="text-xs font-normal">
                        {patient.type}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "morning"
  if (hour < 17) return "afternoon"
  return "evening"
}
