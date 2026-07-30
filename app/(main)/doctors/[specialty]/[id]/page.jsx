"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import { mockDoctors } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { DoctorProfile } from "./_components/doctor-profile";

export default function DoctorDetailsPage() {
  const params = useParams();
  const doctor = mockDoctors.find((d) => d.id === params.id);

  const availableDays = useMemo(() => {
    // Generate next 7 days for mock
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      const slots = [];
      
      // Mock some empty days (e.g. Sunday)
      if (d.getDay() !== 0) {
        slots.push({ startTime: "09:00", endTime: "09:30", formatted: "09:00 AM" });
        slots.push({ startTime: "09:30", endTime: "10:00", formatted: "09:30 AM" });
        slots.push({ startTime: "10:00", endTime: "10:30", formatted: "10:00 AM" });
        slots.push({ startTime: "14:00", endTime: "14:30", formatted: "02:00 PM" });
        slots.push({ startTime: "14:30", endTime: "15:00", formatted: "02:30 PM" });
      }

      days.push({
        date: d,
        displayDate: d.toDateString(),
        slots: slots
      });
    }
    return days;
  }, []);

  if (!doctor) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h2 className="text-2xl font-bold mb-2">Doctor not found</h2>
        <p className="text-muted-foreground">The requested doctor could not be found.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <PageHeader 
        title={`Dr. ${doctor.name.replace("Dr. ", "")}`}
        backLabel="Back to Specialty"
        backHref={`/doctors/${params.specialty}`}
      />
      <DoctorProfile doctor={doctor} availableDays={availableDays} />
    </div>
  );
}
