"use client"

import React from "react"

import { useState } from "react"
import { CalendarIcon, Clock, User, Video, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

const appointmentTypes = [
  { id: "consultation", name: "Initial Consultation", duration: 60 },
  { id: "follow_up", name: "Follow-up", duration: 45 },
  { id: "treatment", name: "Treatment Session", duration: 60 },
  { id: "assessment", name: "Assessment", duration: 45 },
  { id: "other", name: "Other", duration: 30 },
]

const mockPatients = [
  { id: "p1", name: "Jean Dupont" },
  { id: "p2", name: "Marie Lambert" },
  { id: "p3", name: "Thomas Martin" },
  { id: "p4", name: "Sophie Bernard" },
  { id: "p5", name: "Pierre Rousseau" },
]

const rooms = [
  { id: "room1", name: "Room 1" },
  { id: "room2", name: "Room 2" },
  { id: "room3", name: "Room 3" },
]

interface NewAppointmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  preselectedPatientId?: string
  preselectedDate?: Date
}

export function NewAppointmentDialog({
  open,
  onOpenChange,
  preselectedPatientId,
  preselectedDate,
}: NewAppointmentDialogProps) {
  const [isVirtual, setIsVirtual] = useState(false)
  const [selectedType, setSelectedType] = useState("")
  const [selectedPatient, setSelectedPatient] = useState(preselectedPatientId || "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would call an API to create the appointment
    console.log("Creating appointment...")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Schedule Appointment</DialogTitle>
          <DialogDescription>
            Create a new appointment for a patient.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Selection */}
          <div className="space-y-2">
            <Label htmlFor="patient">Patient</Label>
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger>
                <SelectValue placeholder="Select a patient" />
              </SelectTrigger>
              <SelectContent>
                {mockPatients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    <div className="flex items-center gap-2">
                      <User className="size-4 text-muted-foreground" />
                      {patient.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Appointment Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Appointment Type</Label>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {appointmentTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id}>
                    <div className="flex items-center justify-between gap-4">
                      <span>{type.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ({type.duration} min)
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="date"
                  type="date"
                  className="pl-9"
                  defaultValue={
                    preselectedDate
                      ? preselectedDate.toISOString().split("T")[0]
                      : new Date().toISOString().split("T")[0]
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="time" type="time" className="pl-9" defaultValue="09:00" />
              </div>
            </div>
          </div>

          {/* Virtual Toggle */}
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <Video className="size-4 text-muted-foreground" />
              <div>
                <Label htmlFor="virtual" className="font-medium">
                  Video Consultation
                </Label>
                <p className="text-xs text-muted-foreground">
                  Enable for remote appointments
                </p>
              </div>
            </div>
            <Switch id="virtual" checked={isVirtual} onCheckedChange={setIsVirtual} />
          </div>

          {/* Location (if not virtual) */}
          {!isVirtual && (
            <div className="space-y-2">
              <Label htmlFor="room">Room</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent>
                  {rooms.map((room) => (
                    <SelectItem key={room.id} value={room.id}>
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-muted-foreground" />
                        {room.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any notes about this appointment..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Schedule Appointment</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
