"use client";

import * as React from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  FolderKanban,
  PlusCircle,
  UserCheck,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils/cn";
import { toast } from "sonner";

const INITIAL_APPLICANTS = [
  {
    id: "app-1",
    name: "Ramesh Vishwakarma",
    skill: "Carpenter",
    exp: "12 yrs",
    expectedWage: 1100,
    project: "HSR 3BHK Villa Interior",
    status: "Shortlisted",
  },
  {
    id: "app-2",
    name: "Suresh Kumar",
    skill: "Electrician",
    exp: "9 yrs",
    expectedWage: 1000,
    project: "Indiranagar Showroom Wiring",
    status: "Applied",
  },
  {
    id: "app-3",
    name: "Ravi Kumar",
    skill: "Construction Helper",
    exp: "5 yrs",
    expectedWage: 650,
    project: "Whitefield Terrace Waterproofing",
    status: "Hired",
  },
];

export default function EmployerDashboardPage() {
  const [applicants, setApplicants] = React.useState(INITIAL_APPLICANTS);

  const updateStatus = (id: string, nextStatus: string) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: nextStatus } : a))
    );
    toast.success(`Applicant marked as ${nextStatus}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">
            Project Workforce &amp; Hiring
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage multi-category project crews, shortlist verified workers, and
            track active sites.
          </p>
        </div>
        <Button asChild>
          <Link href="/jobs/post">
            <PlusCircle className="h-4 w-4" /> Post Workforce Requirement
          </Link>
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Active Projects", value: "3", icon: FolderKanban },
          { label: "Open Job Posts", value: "5", icon: Briefcase },
          { label: "Applications Received", value: "29", icon: Users },
          { label: "Hired Workforce", value: "14", icon: UserCheck },
        ].map(({ label, value, icon: Icon }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                {label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-black">{value}</p>
          </Card>
        ))}
      </div>

      {/* Worker Applications Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold">Recent Worker Applications</h3>
          <Button variant="outline" size="sm" asChild>
            <Link href="/workers">Search More Workers</Link>
          </Button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs uppercase text-muted-foreground">
              <tr>
                <th className="py-3 pr-4">Worker</th>
                <th className="py-3 pr-4">Skill &amp; Exp</th>
                <th className="py-3 pr-4">Project</th>
                <th className="py-3 pr-4">Expected Wage</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {applicants.map((a) => (
                <tr key={a.id}>
                  <td className="py-3 pr-4 font-bold">{a.name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">
                    {a.skill} &middot; {a.exp}
                  </td>
                  <td className="py-3 pr-4 text-muted-foreground">
                    {a.project}
                  </td>
                  <td className="py-3 pr-4 font-bold">
                    {formatCurrency(a.expectedWage)}/day
                  </td>
                  <td className="py-3 pr-4">
                    <Badge
                      variant={
                        a.status === "Hired"
                          ? "success"
                          : a.status === "Shortlisted"
                            ? "lime"
                            : "secondary"
                      }
                    >
                      {a.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateStatus(a.id, "Shortlisted")}
                      >
                        Shortlist
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => updateStatus(a.id, "Hired")}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Hire
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
