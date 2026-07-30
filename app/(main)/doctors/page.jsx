"use client";

import Link from "next/link";
import { specialtiesData } from "@/lib/data";

export default function DoctorsHome() {
  return (
    <div className="flex flex-col items-center">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-foreground">
          Find Your Doctor
        </h1>
        <p className="text-lg text-muted-foreground">
          Browse by specialty or view all available healthcare providers
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-5xl">
        {specialtiesData.map((specialty) => {
          const Icon = specialty.icon;
          return (
            <Link 
              key={specialty.id} 
              href={`/doctors/${specialty.id}`}
              className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl border-2 border-transparent hover:border-emerald-500 shadow-sm hover:shadow-md transition-all cursor-pointer h-full"
            >
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-105">
                <Icon className="w-10 h-10 text-emerald-600" />
              </div>
              <span className="font-semibold text-center">{specialty.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
