import Image from "next/image";
import Link from "next/link";
import { User, Star, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function DoctorCard({ doctor }) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row h-full">
          {/* Avatar Section */}
          <div className="w-full sm:w-1/3 bg-emerald-50/50 flex items-center justify-center p-6 border-b sm:border-b-0 sm:border-r">
            <div className="relative w-32 h-32 rounded-full overflow-hidden bg-emerald-100 flex items-center justify-center border-4 border-white shadow-sm">
              {doctor.imageUrl ? (
                <Image
                  src={doctor.imageUrl}
                  alt={doctor.name}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              ) : (
                <User className="w-16 h-16 text-emerald-400" />
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold tracking-tight">{doctor.name}</h3>
                {doctor.verified && (
                  <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-emerald-600" />
                    Verified
                  </Badge>
                )}
              </div>
              
              <div className="text-sm font-medium text-emerald-600 mb-3">
                {doctor.specialty} • {doctor.experience} years experience
              </div>
              
              <p className="text-muted-foreground text-sm line-clamp-2 mb-6">
                {doctor.description}
              </p>
            </div>

            <Link href={`/doctors/${doctor.specialty.toLowerCase().replace(/ /g, '-')}/${doctor.id}`} className="block w-full">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                <Calendar className="w-4 h-4 mr-2" />
                View Profile & Book
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
