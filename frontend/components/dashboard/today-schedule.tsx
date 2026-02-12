"use client"

import Link from "next/link"
import { Clock, MapPin, MoreHorizontal, Video, Check, X } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { t } from "@/lib/i18n"

type AppointmentStatus = "scheduled" | "confirmed" | "in_progress" | "completed" | "cancelled"

interface Appointment {
  id: string
  patientId: string
  patientName: string
  time: string
  duration: string
  type: string
  status: AppointmentStatus
  isVirtual?: boolean
  location?: string
}

const todaysAppointments: Appointment[] = [
  {
    id: "a1",
    patientId: "p1",
    patientName: "Jean Dupont",
    time: "09:00",
    duration: "45 min",
    type: "Suivi",
    status: "completed",
    location: "Salle 1",
  },
  {
    id: "a2",
    patientId: "p2",
    patientName: "Marie Lambert",
    time: "10:30",
    duration: "60 min",
    type: "Première consultation",
    status: "in_progress",
    location: "Salle 2",
  },
  {
    id: "a3",
    patientId: "p3",
    patientName: "Thomas Martin",
    time: "12:00",
    duration: "30 min",
    type: "Séance",
    status: "confirmed",
    isVirtual: true,
  },
  {
    id: "a4",
    patientId: "p4",
    patientName: "Sophie Bernard",
    time: "14:00",
    duration: "45 min",
    type: "Bilan",
    status: "scheduled",
    location: "Salle 1",
  },
  {
    id: "a5",
    patientId: "p5",
    patientName: "Pierre Rousseau",
    time: "15:00",
    duration: "60 min",
    type: "Suivi",
    status: "scheduled",
    location: "Salle 3",
  },
  {
    id: "a6",
    patientId: "p6",
    patientName: "Claire Moreau",
    time: "16:30",
    duration: "45 min",
    type: "Première consultation",
    status: "confirmed",
    location: "Salle 2",
  },
]

const statusConfig: Record<AppointmentStatus, { label: string; className: string }> = {
  scheduled: { label: t("dashboard.schedule.status.scheduled"), className: "bg-muted text-muted-foreground" },
  confirmed: { label: t("dashboard.schedule.status.confirmed"), className: "bg-info/10 text-info" },
  in_progress: { label: t("dashboard.schedule.status.inProgress"), className: "bg-accent text-accent-foreground" },
  completed: { label: t("dashboard.schedule.status.completed"), className: "bg-success/10 text-success" },
  cancelled: { label: t("dashboard.schedule.status.cancelled"), className: "bg-destructive/10 text-destructive" },
}

export function TodaySchedule() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">{t("dashboard.schedule.title")}</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href="/calendar">{t("dashboard.schedule.viewCalendar")}</Link>
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {todaysAppointments.map((appointment, index) => (
              <div
                key={appointment.id}
                className={`relative flex gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50 ${
                  appointment.status === "in_progress" ? "border-accent bg-accent/5" : ""
                }`}
              >
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div
                    className={`size-3 rounded-full ${
                      appointment.status === "completed"
                        ? "bg-success"
                        : appointment.status === "in_progress"
                          ? "bg-accent"
                          : "bg-border"
                    }`}
                  />
                  {index < todaysAppointments.length - 1 && <div className="mt-1 h-full w-px bg-border" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-10">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-sm">
                          {appointment.patientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div>
                        <Link
                          href={`/patients/${appointment.patientId}`}
                          className="font-medium text-sm hover:underline"
                        >
                          {appointment.patientName}
                        </Link>
                        <p className="text-xs text-muted-foreground">{appointment.type}</p>
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                          <span className="sr-only">{t("dashboard.schedule.sr.options")}</span>
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/patients/${appointment.patientId}`}>
                            {t("dashboard.schedule.menu.viewPatient")}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>{t("dashboard.schedule.menu.start")}</DropdownMenuItem>
                        <DropdownMenuItem>{t("dashboard.schedule.menu.addNote")}</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>{t("dashboard.schedule.menu.reschedule")}</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          {t("dashboard.schedule.menu.cancel")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {appointment.time} ({appointment.duration})
                    </span>

                    {appointment.isVirtual ? (
                      <span className="flex items-center gap-1 text-info">
                        <Video className="size-3.5" />
                        {t("dashboard.schedule.virtual")}
                      </span>
                    ) : (
                      appointment.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="size-3.5" />
                          {appointment.location}
                        </span>
                      )
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className={`text-xs font-normal ${statusConfig[appointment.status].className}`}
                    >
                      {statusConfig[appointment.status].label}
                    </Badge>

                    {appointment.status === "scheduled" && (
                      <div className="flex gap-1 ml-auto">
                        <Button variant="ghost" size="icon" className="size-7">
                          <Check className="size-4 text-success" />
                          <span className="sr-only">{t("dashboard.schedule.sr.confirm")}</span>
                        </Button>
                        <Button variant="ghost" size="icon" className="size-7">
                          <X className="size-4 text-destructive" />
                          <span className="sr-only">{t("dashboard.schedule.sr.cancel")}</span>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}