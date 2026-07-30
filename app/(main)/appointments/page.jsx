"use client";

import { useState } from "react";
import { mockAppointments } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "./_components/empty-state";
import { AppointmentCard } from "./_components/appointment-card";
import { Button } from "@/components/ui/button";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState(mockAppointments);
  const [filter, setFilter] = useState("All");

  const filters = ["All", "Upcoming", "Completed", "Cancelled"];

  const handleCancel = (id) => {
    // In a real app this would be an API call
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, status: "Cancelled" } : apt
    ));
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filter === "All") return true;
    return apt.status === filter;
  });

  return (
    <div className="w-full flex flex-col gap-8">
      <PageHeader 
        title="My Appointments"
        backLabel="Doctors"
        backHref="/doctors"
      />
      <div className="-mt-6 mb-2">
        <p className="text-muted-foreground">Manage your upcoming and previous consultations.</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
        {filters.map(f => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f)}
            className={`rounded-full px-6 ${
              filter === f 
                ? "bg-emerald-600 hover:bg-emerald-700 text-white" 
                : "text-foreground hover:text-emerald-700 hover:border-emerald-200"
            }`}
          >
            {f}
          </Button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-6">
        {filteredAppointments.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-6">
            {filteredAppointments.map(apt => (
              <AppointmentCard 
                key={apt.id} 
                appointment={apt} 
                onCancel={handleCancel}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
