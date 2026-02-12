"use client"

import { Calendar, Users, FileText, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    title: "Today's Appointments",
    value: "8",
    description: "2 completed, 6 remaining",
    icon: Calendar,
    trend: "+2 from yesterday",
  },
  {
    title: "Active Patients",
    value: "142",
    description: "12 new this month",
    icon: Users,
    trend: "+8% from last month",
  },
  {
    title: "Pending Notes",
    value: "3",
    description: "Due for completion",
    icon: FileText,
    trend: "2 urgent",
  },
  {
    title: "Avg. Session Time",
    value: "42m",
    description: "This week",
    icon: Clock,
    trend: "-5m from average",
  },
]

export function QuickStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </div>
              <div className="rounded-lg bg-muted p-2.5">
                <stat.icon className="size-5 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
