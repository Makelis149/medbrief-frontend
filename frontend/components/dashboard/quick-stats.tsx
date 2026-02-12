"use client"

import { Calendar, Users, FileText, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { t } from "@/lib/i18n"

const stats = [
  {
    title: t("dashboard.stats.apptsToday"),
    value: "8",
    description: t("dashboard.stats.apptsTodaySub"),
    icon: Calendar,
  },
  {
    title: t("dashboard.stats.activePatients"),
    value: "142",
    description: t("dashboard.stats.activePatientsSub"),
    icon: Users,
  },
  {
    title: t("dashboard.stats.recentNotes"),
    value: "3",
    description: t("dashboard.stats.recentNotesSub"),
    icon: FileText,
  },
  {
    title: t("dashboard.stats.avgTime"),
    value: "42m",
    description: t("dashboard.stats.avgTimeSub"),
    icon: Clock,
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