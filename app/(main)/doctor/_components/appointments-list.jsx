"use client";

import Image from "next/image";
import { Calendar, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockDoctorAppointments } from "@/lib/data";

export function AppointmentsList() {
  return (
    <div className="space-y-6">
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-emerald-600" />
            <CardTitle className="text-2xl font-bold">Upcoming Appointments</CardTitle>
          </div>
          <CardDescription>Manage and view your upcoming patient consultations.</CardDescription>
        </CardHeader>
        <CardContent>
          {mockDoctorAppointments.length > 0 ? (
            <div className="space-y-4">
              {mockDoctorAppointments.map((apt) => (
                <div key={apt.id} className="flex flex-col md:flex-row items-center justify-between p-4 border rounded-xl hover:bg-muted/20 transition-colors gap-4">
                  
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-emerald-100 flex-shrink-0 flex items-center justify-center">
                      {apt.patientImage ? (
                        <Image src={apt.patientImage} alt={apt.patientName} fill sizes="48px" className="object-cover" />
                      ) : (
                        <User className="w-6 h-6 text-emerald-400" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{apt.patientName}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{apt.date}</span>
                        <span>•</span>
                        <span>{apt.time}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 w-full md:w-auto md:justify-end">
                    <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
                      {apt.type}
                    </Badge>
                    <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                      {apt.status}
                    </Badge>
                    <Button variant="outline" className="ml-auto md:ml-2">
                      View Details
                    </Button>
                  </div>
                  
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-xl bg-muted/30">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">No Upcoming Appointments</h3>
              <p className="text-muted-foreground">You don't have any appointments scheduled yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
