"use client"

import { t } from "@/lib/i18n"
import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  User,
  Video,
  MapPin,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { NewAppointmentDialog } from "./new-appointment-dialog"

type ViewType = "day" | "week" | "month"

interface TimeSlot {
  hour: number
  appointments: Appointment[]
}

interface Appointment {
  id: string
  patientId: string
  patientName: string
  time: string
  endTime: string
  duration: number
  type: string
  status: "scheduled" | "confirmed" | "in_progress" | "completed" | "cancelled"
  practitioner: string
  isVirtual?: boolean
  location?: string
}

// Mock appointments for today
const mockAppointments: Appointment[] = [
  {
    id: "a1",
    patientId: "p1",
    patientName: "Jean Dupont",
    time: "09:00",
    endTime: "09:45",
    duration: 45,
    type: "Follow-up",
    status: "completed",
    practitioner: "Dr. Chen",
    location: "Room 1",
  },
  {
    id: "a2",
    patientId: "p2",
    patientName: "Marie Lambert",
    time: "10:30",
    endTime: "11:30",
    duration: 60,
    type: "Initial Consultation",
    status: "in_progress",
    practitioner: "Dr. Chen",
    location: "Room 2",
  },
  {
    id: "a3",
    patientId: "p3",
    patientName: "Thomas Martin",
    time: "12:00",
    endTime: "12:30",
    duration: 30,
    type: "Treatment",
    status: "confirmed",
    practitioner: "Dr. Chen",
    isVirtual: true,
  },
  {
    id: "a4",
    patientId: "p4",
    patientName: "Sophie Bernard",
    time: "14:00",
    endTime: "14:45",
    duration: 45,
    type: "Assessment",
    status: "scheduled",
    practitioner: "Dr. Chen",
    location: "Room 1",
  },
  {
    id: "a5",
    patientId: "p5",
    patientName: "Pierre Rousseau",
    time: "15:00",
    endTime: "16:00",
    duration: 60,
    type: "Follow-up",
    status: "scheduled",
    practitioner: "Dr. Chen",
    location: "Room 3",
  },
  {
    id: "a6",
    patientId: "p6",
    patientName: "Claire Moreau",
    time: "16:30",
    endTime: "17:15",
    duration: 45,
    type: "Initial Consultation",
    status: "confirmed",
    practitioner: "Dr. Chen",
    location: "Room 2",
  },
]

const practitioners = [
  { id: "all", name: "All Practitioners" },
  { id: "dr-chen", name: "Dr. Sarah Chen" },
  { id: "dr-martin", name: "Dr. Pierre Martin" },
  { id: "dr-bernard", name: "Dr. Marie Bernard" },
]

const statusColors: Record<string, string> = {
  scheduled: "bg-muted border-muted-foreground/20",
  confirmed: "bg-info/10 border-info/30",
  in_progress: "bg-accent/10 border-accent/30",
  completed: "bg-success/10 border-success/30",
  cancelled: "bg-destructive/10 border-destructive/30",
}

const hours = Array.from({ length: 11 }, (_, i) => i + 8) // 8 AM to 6 PM

export function CalendarContent() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<ViewType>("day")
  const [selectedPractitioner, setSelectedPractitioner] = useState("all")
  const [newAppointmentOpen, setNewAppointmentOpen] = useState(false)

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    if (view === "day") {
      newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1))
    } else if (view === "week") {
      newDate.setDate(newDate.getDate() + (direction === "next" ? 7 : -7))
    } else {
      newDate.setMonth(newDate.getMonth() + (direction === "next" ? 1 : -1))
    }
    setCurrentDate(newDate)
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const formatDateHeader = () => {
    if (view === "day") {
      return currentDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    } else if (view === "week") {
      const startOfWeek = new Date(currentDate)
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(startOfWeek.getDate() + 6)
      return `${startOfWeek.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${endOfWeek.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
    } else {
      return currentDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    }
  }

  const getAppointmentPosition = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number)
    const startHour = 8
    const topOffset = (hours - startHour) * 80 + (minutes / 60) * 80
    return topOffset
  }

  const getAppointmentHeight = (duration: number) => {
    return (duration / 60) * 80
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" onClick={() => navigateDate("prev")}>
              <ChevronLeft className="size-4" />
              <span className="sr-only">Previous</span>
            </Button>
            <Button variant="outline" size="icon" onClick={() => navigateDate("next")}>
              <ChevronRight className="size-4" />
              <span className="sr-only">Next</span>
            </Button>
          </div>
          <Button variant="outline" size="sm" onClick={goToToday}>
            Today
          </Button>
          <h1 className="text-lg font-semibold">{formatDateHeader()}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedPractitioner} onValueChange={setSelectedPractitioner}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select practitioner" />
            </SelectTrigger>
            <SelectContent>
              {practitioners.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Tabs value={view} onValueChange={(v) => setView(v as ViewType)}>
            <TabsList>
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button onClick={() => setNewAppointmentOpen(true)}>
            <Plus className="mr-2 size-4" />
            {t("calendar.newAppointment")}
          </Button>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Time Grid - Day View */}
        {view === "day" && (
          <div className="flex flex-1">
            {/* Time Labels */}
            <div className="w-20 flex-shrink-0 border-r bg-muted/30">
              <div className="h-12 border-b" /> {/* Header spacer */}
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="h-20 border-b px-2 py-1 text-right text-xs text-muted-foreground"
                >
                  {hour.toString().padStart(2, "0")}:00
                </div>
              ))}
            </div>

            {/* Appointments Grid */}
            <ScrollArea className="flex-1">
              <div className="relative min-h-full">
                {/* Header */}
                <div className="sticky top-0 z-10 flex h-12 items-center justify-center border-b bg-background text-sm font-medium">
                  {currentDate.toLocaleDateString("en-US", {
                    weekday: "short",
                    day: "numeric",
                  })}
                </div>

                {/* Time slots */}
                <div className="relative">
                  {hours.map((hour) => (
                    <div key={hour} className="h-20 border-b border-dashed" />
                  ))}

                  {/* Appointments */}
                  <div className="absolute inset-0 p-1">
                    {mockAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className={`absolute left-1 right-1 rounded-md border p-2 cursor-pointer transition-all hover:shadow-md ${statusColors[appointment.status]}`}
                        style={{
                          top: `${getAppointmentPosition(appointment.time) + 48}px`,
                          height: `${getAppointmentHeight(appointment.duration) - 4}px`,
                        }}
                      >
                        <div className="flex h-full flex-col overflow-hidden">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-sm truncate">
                              {appointment.patientName}
                            </span>
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 shrink-0">
                              {appointment.type}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="size-3" />
                              {appointment.time} - {appointment.endTime}
                            </span>
                          </div>
                          {appointment.duration >= 45 && (
                            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                              {appointment.isVirtual ? (
                                <span className="flex items-center gap-1 text-info">
                                  <Video className="size-3" />
                                  Video Call
                                </span>
                              ) : (
                                <span className="flex items-center gap-1">
                                  <MapPin className="size-3" />
                                  {appointment.location}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>

            {/* Side Panel - Appointment Details */}
            <div className="w-80 flex-shrink-0 border-l bg-muted/30">
              <div className="p-4">
                <h2 className="font-medium mb-4">Today&apos;s Summary</h2>
                <div className="space-y-3">
                  <Card>
                    <CardContent className="pt-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-semibold">{mockAppointments.length}</p>
                          <p className="text-xs text-muted-foreground">Total</p>
                        </div>
                        <div>
                          <p className="text-2xl font-semibold">
                            {mockAppointments.filter((a) => a.status === "completed").length}
                          </p>
                          <p className="text-xs text-muted-foreground">Completed</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Separator className="my-4" />

                <h3 className="text-sm font-medium mb-3">Upcoming</h3>
                <div className="space-y-2">
                  {mockAppointments
                    .filter((a) => a.status !== "completed")
                    .slice(0, 4)
                    .map((apt) => (
                      <Card key={apt.id} className="cursor-pointer hover:bg-muted/50">
                        <CardContent className="p-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="size-8">
                              <AvatarFallback className="text-xs">
                                {apt.patientName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{apt.patientName}</p>
                              <p className="text-xs text-muted-foreground">
                                {apt.time} • {apt.type}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Week View */}
        {view === "week" && (
          <div className="flex-1 p-4">
            <WeekView currentDate={currentDate} appointments={mockAppointments} />
          </div>
        )}

        {/* Month View */}
        {view === "month" && (
          <div className="flex-1 p-4">
            <MonthView currentDate={currentDate} appointments={mockAppointments} />
          </div>
        )}
      </div>

      {/* {t("calendar.newAppointment")} Dialog */}
      <NewAppointmentDialog
        open={newAppointmentOpen}
        onOpenChange={setNewAppointmentOpen}
      />
    </div>
  )
}

function WeekView({
  currentDate,
  appointments,
}: {
  currentDate: Date
  appointments: Appointment[]
}) {
  const startOfWeek = new Date(currentDate)
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(startOfWeek)
    day.setDate(startOfWeek.getDate() + i)
    return day
  })

  return (
    <div className="h-full">
      <div className="grid grid-cols-7 gap-2 h-full">
        {weekDays.map((day, index) => {
          const isToday = day.toDateString() === new Date().toDateString()
          const dayAppointments = appointments.slice(0, Math.floor(Math.random() * 4))

          return (
            <Card
              key={index}
              className={`flex flex-col overflow-hidden ${isToday ? "ring-2 ring-accent" : ""}`}
            >
              <CardHeader className="py-2 px-3 bg-muted/50">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">
                    {day.toLocaleDateString("en-US", { weekday: "short" })}
                  </p>
                  <p
                    className={`text-lg font-semibold ${isToday ? "text-accent" : ""}`}
                  >
                    {day.getDate()}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-2 overflow-auto">
                <div className="space-y-1">
                  {dayAppointments.map((apt, i) => (
                    <div
                      key={i}
                      className={`text-xs p-1.5 rounded ${statusColors[apt.status]}`}
                    >
                      <p className="font-medium truncate">{apt.time}</p>
                      <p className="text-muted-foreground truncate">{apt.patientName}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function MonthView({
  currentDate,
  appointments,
}: {
  currentDate: Date
  appointments: Appointment[]
}) {
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
  const startDay = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const days = Array.from({ length: 42 }, (_, i) => {
    const day = i - startDay + 1
    if (day < 1 || day > daysInMonth) return null
    return new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
  })

  return (
    <div className="h-full flex flex-col">
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 flex-1">
        {days.map((day, index) => {
          if (!day) {
            return <div key={index} className="bg-muted/20 rounded" />
          }

          const isToday = day.toDateString() === new Date().toDateString()
          const appointmentCount = Math.floor(Math.random() * 5)

          return (
            <div
              key={index}
              className={`p-2 rounded border cursor-pointer hover:bg-muted/50 transition-colors ${
                isToday ? "ring-2 ring-accent bg-accent/5" : "bg-background"
              }`}
            >
              <p
                className={`text-sm font-medium mb-1 ${isToday ? "text-accent" : ""}`}
              >
                {day.getDate()}
              </p>
              {appointmentCount > 0 && (
                <div className="space-y-0.5">
                  {Array.from({ length: Math.min(appointmentCount, 3) }).map((_, i) => (
                    <div
                      key={i}
                      className="h-1.5 rounded-full bg-accent/40"
                    />
                  ))}
                  {appointmentCount > 3 && (
                    <p className="text-[10px] text-muted-foreground">
                      +{appointmentCount - 3} more
                    </p>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
