"use client"

import Link from "next/link"
import { Plus, Calendar, Clock, MapPin, Video, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Mock appointments data
const upcomingAppointments = [
  {
    id: "a1",
    title: "Follow-up Session",
    date: new Date("2024-02-01T10:00:00"),
    duration: 45,
    type: "Follow-up",
    status: "confirmed" as const,
    practitioner: "Dr. Sarah Chen",
    location: "Room 1",
  },
  {
    id: "a2",
    title: "Treatment Session",
    date: new Date("2024-02-08T14:30:00"),
    duration: 60,
    type: "Treatment",
    status: "scheduled" as const,
    practitioner: "Dr. Sarah Chen",
    isVirtual: true,
  },
]

const pastAppointments = [
  {
    id: "a3",
    title: "Initial Consultation",
    date: new Date("2024-01-20T09:00:00"),
    duration: 60,
    type: "Consultation",
    status: "completed" as const,
    practitioner: "Dr. Sarah Chen",
    location: "Room 2",
  },
  {
    id: "a4",
    title: "Follow-up Session",
    date: new Date("2024-01-15T11:00:00"),
    duration: 45,
    type: "Follow-up",
    status: "completed" as const,
    practitioner: "Dr. Sarah Chen",
    location: "Room 1",
  },
  {
    id: "a5",
    title: "Treatment Session",
    date: new Date("2024-01-10T10:00:00"),
    duration: 60,
    type: "Treatment",
    status: "completed" as const,
    practitioner: "Dr. Sarah Chen",
    location: "Room 1",
  },
]

const statusColors: Record<string, string> = {
  scheduled: "bg-muted text-muted-foreground",
  confirmed: "bg-info/10 text-info",
  in_progress: "bg-accent/10 text-accent",
  completed: "bg-success/10 text-success",
  cancelled: "bg-destructive/10 text-destructive",
  no_show: "bg-warning/10 text-warning",
}

interface PatientAppointmentsProps {
  patientId: string
}

export function PatientAppointments({ patientId }: PatientAppointmentsProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const AppointmentCard = ({
    appointment,
    isPast = false,
  }: {
    appointment: (typeof upcomingAppointments)[0]
    isPast?: boolean
  }) => (
    <Card className={`transition-colors ${isPast ? "opacity-75" : "hover:bg-muted/50"}`}>
      <CardContent className="pt-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <div className="flex flex-col items-center justify-center rounded-lg bg-muted px-3 py-2 min-w-[60px]">
              <span className="text-xs text-muted-foreground">
                {appointment.date.toLocaleDateString("en-US", { month: "short" })}
              </span>
              <span className="text-xl font-semibold">{appointment.date.getDate()}</span>
            </div>
            <div className="space-y-1">
              <p className="font-medium">{appointment.title}</p>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" />
                  {formatTime(appointment.date)} ({appointment.duration} min)
                </span>
                {"isVirtual" in appointment && appointment.isVirtual ? (
                  <span className="flex items-center gap-1 text-info">
                    <Video className="size-3.5" />
                    Video Call
                  </span>
                ) : (
                  "location" in appointment && (
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {appointment.location}
                    </span>
                  )
                )}
              </div>
              <p className="text-sm text-muted-foreground">{appointment.practitioner}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className={`text-xs capitalize ${statusColors[appointment.status]}`}
            >
              {appointment.status.replace("_", " ")}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="size-8">
                  <MoreHorizontal className="size-4" />
                  <span className="sr-only">More options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {!isPast && (
                  <>
                    <DropdownMenuItem>Reschedule</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Cancel</DropdownMenuItem>
                  </>
                )}
                {isPast && (
                  <>
                    <DropdownMenuItem>View Notes</DropdownMenuItem>
                    <DropdownMenuItem>Schedule Follow-up</DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium">Appointments</h2>
          <p className="text-sm text-muted-foreground">
            {upcomingAppointments.length} upcoming, {pastAppointments.length} past
          </p>
        </div>
        <Button asChild>
          <Link href={`/calendar?patientId=${patientId}`}>
            <Plus className="mr-2 size-4" />
            Schedule Appointment
          </Link>
        </Button>
      </div>

      {/* Upcoming */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Upcoming</h3>
        {upcomingAppointments.length > 0 ? (
          upcomingAppointments.map((apt) => (
            <AppointmentCard key={apt.id} appointment={apt} />
          ))
        ) : (
          <Card>
            <CardContent className="py-8 text-center">
              <Calendar className="mx-auto size-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">No upcoming appointments</p>
              <Button variant="outline" size="sm" className="mt-4 bg-transparent" asChild>
                <Link href={`/calendar?patientId=${patientId}`}>Schedule Now</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Past */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Past Appointments</h3>
        {pastAppointments.map((apt) => (
          <AppointmentCard key={apt.id} appointment={apt} isPast />
        ))}
      </div>
    </div>
  )
}
