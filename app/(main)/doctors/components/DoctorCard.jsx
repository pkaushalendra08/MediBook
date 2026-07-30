import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function DoctorCard({ doctor }) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow bg-card">
      <div className="bg-muted w-full aspect-square relative">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                doctor.availability ? "bg-green-500" : "bg-red-500"
              }`}
            />
            <span className="text-sm font-medium text-muted-foreground">
              {doctor.availability ? "Available" : "Not Available"}
            </span>
          </div>
          <span className="text-sm font-semibold flex items-center gap-1">
            ⭐ {doctor.rating}
          </span>
        </div>
        
        <div>
          <h3 className="text-xl font-bold truncate">{doctor.name}</h3>
          <p className="text-sm text-muted-foreground truncate">{doctor.specialty}</p>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-primary">
            {doctor.experience} Years Exp.
          </span>
          <span className="font-medium">
            ${doctor.consultationFee} / session
          </span>
        </div>
        
        <Link href={`/doctors/${doctor.specialty.toLowerCase().replace(/ /g, '-')}/${doctor.id}`} className="block mt-2">
          <Button variant={doctor.availability ? "default" : "outline"} className="w-full" disabled={!doctor.availability}>
            Book Appointment
          </Button>
        </Link>
      </div>
    </div>
  );
}
