import Image from "next/image";
import { Calendar, Clock, User, Video, Building, RotateCcw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AppointmentStatusBadge } from "./appointment-status-badge";
import Link from "next/link";

export function AppointmentCard({ appointment, onCancel }) {
  const isVideo = appointment.consultationType === "Video Consultation";

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          
          {/* Left section: Doctor Info */}
          <div className="p-6 flex flex-col md:w-1/3 border-b md:border-b-0 md:border-r bg-emerald-50/30">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-emerald-100 shrink-0 flex items-center justify-center">
                {appointment.doctorImage ? (
                  <Image src={appointment.doctorImage} alt={appointment.doctorName} fill sizes="64px" className="object-cover" />
                ) : (
                  <User className="w-8 h-8 text-emerald-400" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-lg">{appointment.doctorName}</h3>
                <p className="text-emerald-700 text-sm font-medium">{appointment.specialty}</p>
              </div>
            </div>
          </div>

          {/* Middle section: Appointment Details */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-foreground">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold">{appointment.appointmentDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{appointment.appointmentTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground pt-1">
                    {isVideo ? <Video className="w-4 h-4 text-blue-500" /> : <Building className="w-4 h-4 text-amber-500" />}
                    <span className="text-sm text-muted-foreground">{appointment.consultationType}</span>
                  </div>
                </div>
                
                <AppointmentStatusBadge status={appointment.status} />
              </div>

              {appointment.notes && (
                <>
                  <Separator />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Patient Notes</p>
                    <p className="text-sm text-foreground/80 line-clamp-2 italic">"{appointment.notes}"</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right section: Actions */}
          <div className="p-6 bg-muted/20 flex flex-col justify-center gap-3 md:w-48 border-t md:border-t-0 md:border-l">
            {appointment.status === "Upcoming" && (
              <>
                <Button variant="outline" className="w-full text-emerald-700 border-emerald-200 hover:bg-emerald-50">
                  View Details
                </Button>
                <Button variant="ghost" onClick={() => onCancel(appointment.id)} className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
                  Cancel
                </Button>
              </>
            )}
            
            {(appointment.status === "Completed" || appointment.status === "Cancelled") && (
              <Link href="/doctors" className="w-full">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Book Again
                </Button>
              </Link>
            )}
          </div>
          
        </div>
      </CardContent>
    </Card>
  );
}
