"use client"

import { tf } from "@/lib/i18n"
import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Plus,
  Upload,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  ArrowUpDown,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

// Mock patient data
const mockPatients = [
  {
    id: "p1",
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@email.com",
    phone: "+33 6 12 34 56 78",
    dateOfBirth: new Date("1985-03-15"),
    status: "active" as const,
    lastVisit: new Date("2024-01-15"),
    nextAppointment: new Date("2024-02-01"),
    practitioner: "Dr. Chen",
    tags: ["Chronic Pain", "Follow-up"],
  },
  {
    id: "p2",
    firstName: "Marie",
    lastName: "Lambert",
    email: "marie.lambert@email.com",
    phone: "+33 6 98 76 54 32",
    dateOfBirth: new Date("1992-07-22"),
    status: "active" as const,
    lastVisit: new Date("2024-01-20"),
    nextAppointment: new Date("2024-01-25"),
    practitioner: "Dr. Chen",
    tags: ["New Patient"],
  },
  {
    id: "p3",
    firstName: "Thomas",
    lastName: "Martin",
    email: "thomas.martin@email.com",
    phone: "+33 6 11 22 33 44",
    dateOfBirth: new Date("1978-11-08"),
    status: "active" as const,
    lastVisit: new Date("2024-01-18"),
    nextAppointment: null,
    practitioner: "Dr. Chen",
    tags: ["Post-Surgery"],
  },
  {
    id: "p4",
    firstName: "Sophie",
    lastName: "Bernard",
    email: "sophie.bernard@email.com",
    phone: "+33 6 55 66 77 88",
    dateOfBirth: new Date("1995-02-28"),
    status: "inactive" as const,
    lastVisit: new Date("2023-11-10"),
    nextAppointment: null,
    practitioner: "Dr. Martin",
    tags: [],
  },
  {
    id: "p5",
    firstName: "Pierre",
    lastName: "Rousseau",
    email: "pierre.rousseau@email.com",
    phone: "+33 6 99 88 77 66",
    dateOfBirth: new Date("1968-09-12"),
    status: "active" as const,
    lastVisit: new Date("2024-01-22"),
    nextAppointment: new Date("2024-02-05"),
    practitioner: "Dr. Chen",
    tags: ["Elderly", "Mobility"],
  },
  {
    id: "p6",
    firstName: "Claire",
    lastName: "Moreau",
    email: "claire.moreau@email.com",
    phone: "+33 6 44 33 22 11",
    dateOfBirth: new Date("2001-05-18"),
    status: "active" as const,
    lastVisit: new Date("2024-01-19"),
    nextAppointment: new Date("2024-01-30"),
    practitioner: "Dr. Chen",
    tags: ["Sports Injury"],
  },
]

export function PatientsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredPatients = mockPatients.filter((patient) => {
    const matchesSearch =
      patient.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || patient.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const formatDate = (date: Date | null) => {
    if (!date) return "—"
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const calculateAge = (dob: Date) => {
    const today = new Date()
    let age = today.getFullYear() - dob.getFullYear()
    const m = today.getMonth() - dob.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--
    }
    return age
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">t("patients.title")</h1>
          <p className="text-muted-foreground">
            Manage and view all patient records
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/patients/import">
              <Upload className="mr-2 size-4" />
              Import
            </Link>
          </Button>
          <Button asChild>
            <Link href="/patients/new">
              <Plus className="mr-2 size-4" />
              Add Patient
            </Link>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search patients by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="size-4" />
                <span className="sr-only">More filters</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results count */}
      <div className="text-sm text-muted-foreground">
       <div className="text-sm text-muted-foreground">
		{tf("patients.count", {
		shown: filteredPatients.length,
		total: mockPatients.length,
  })}
</div> 
      </div>

      {/* Patient Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">
                <Button variant="ghost" className="h-8 px-2 -ml-2 font-medium">
                  Patient
                  <ArrowUpDown className="ml-2 size-4" />
                </Button>
              </TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>Last Visit</TableHead>
              <TableHead>Next Appointment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPatients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell>
                  <Link
                    href={`/patients/${patient.id}`}
                    className="flex items-center gap-3 hover:underline"
                  >
                    <Avatar className="size-10">
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        {patient.firstName[0]}
                        {patient.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">
                        {patient.firstName} {patient.lastName}
                      </p>
                      <div className="flex gap-1 mt-0.5">
                        {patient.tags.slice(0, 2).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-[10px] px-1.5 py-0 font-normal"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {patient.tags.length > 2 && (
                          <span className="text-xs text-muted-foreground">
                            +{patient.tags.length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-sm">
                      <Mail className="size-3.5 text-muted-foreground" />
                      <span className="text-muted-foreground truncate max-w-[180px]">
                        {patient.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm">
                      <Phone className="size-3.5 text-muted-foreground" />
                      <span className="text-muted-foreground">{patient.phone}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{calculateAge(patient.dateOfBirth)} yrs</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(patient.lastVisit)}
                  </span>
                </TableCell>
                <TableCell>
                  {patient.nextAppointment ? (
                    <div className="flex items-center gap-1.5 text-sm">
                      <Calendar className="size-3.5 text-accent" />
                      <span>{formatDate(patient.nextAppointment)}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">None scheduled</span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={patient.status === "active" ? "default" : "secondary"}
                    className={`capitalize ${
                      patient.status === "active"
                        ? "bg-success/10 text-success hover:bg-success/20"
                        : ""
                    }`}
                  >
                    {patient.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontal className="size-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/patients/${patient.id}`}>t("patients.viewProfile")</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/patients/${patient.id}/edit`}>t("common.edit")</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Schedule Appointment</DropdownMenuItem>
                      <DropdownMenuItem>Add Note</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        Archive Patient
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
