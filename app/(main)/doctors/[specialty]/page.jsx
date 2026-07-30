"use client";

import { useParams } from "next/navigation";
import { mockDoctors, specialtiesData } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { DoctorCard } from "../components/doctor-card";

export default function DoctorsBySpecialtyPage() {
  const params = useParams();
  const specialtySlug = params.specialty;

  // Find specialty name for the header
  const specialty = specialtiesData.find(s => s.id === specialtySlug);
  const specialtyName = specialty ? specialty.name : specialtySlug;

  // Filter doctors (mock match by name containing the specialty slug or exact match)
  const filteredDoctors = mockDoctors.filter(
    (doctor) => doctor.specialty.toLowerCase().replace(/ /g, '-') === specialtySlug
  );

  return (
    <div className="flex flex-col gap-6 w-full">
      <PageHeader 
        title={specialtyName}
        backLabel="All Specialties"
        backHref="/doctors"
      />

      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed rounded-2xl bg-muted/30">
          <h2 className="text-2xl font-bold mb-2">No doctors available</h2>
          <p className="text-muted-foreground max-w-md">
            There are currently no verified doctors in this specialty. Please check back later or choose another specialty.
          </p>
        </div>
      )}
    </div>
  );
}
