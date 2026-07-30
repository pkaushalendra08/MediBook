"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { User, Medal, ChevronDown, ChevronUp, Calendar, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SlotPicker } from "./slot-picker";

export function DoctorProfile({ doctor, availableDays }) {
  const [showBooking, setShowBooking] = useState(false);
  const bookingRef = useRef(null);

  const toggleBooking = () => {
    setShowBooking((prev) => {
      const next = !prev;
      if (next && bookingRef.current) {
        setTimeout(() => {
          bookingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
      return next;
    });
  };

  const totalSlots = availableDays.reduce((acc, day) => acc + (day.slots?.length || 0), 0);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Left Column (Sticky) */}
      <div className="w-full lg:w-1/3">
        <div className="sticky top-24 space-y-6">
          <Card className="overflow-hidden border-2 border-emerald-500/10 shadow-lg">
            <div className="bg-emerald-50 aspect-square relative flex items-center justify-center">
              {doctor.imageUrl ? (
                <Image
                  src={doctor.imageUrl}
                  alt={doctor.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <User className="w-24 h-24 text-emerald-300" />
              )}
            </div>
            <CardContent className="p-6 text-center space-y-4">
              <h1 className="text-3xl font-bold tracking-tight">{doctor.name}</h1>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                {doctor.specialty}
              </Badge>
              <div className="flex items-center justify-center gap-2 text-muted-foreground font-medium pt-2">
                <Medal className="w-5 h-5 text-amber-500" />
                {doctor.experience} Years Experience
              </div>

              <div className="pt-4 border-t">
                <Button 
                  onClick={toggleBooking}
                  className="w-full h-12 text-lg bg-emerald-600 hover:bg-emerald-700 shadow-md transition-all"
                >
                  {showBooking ? (
                    <>
                      Hide Booking
                      <ChevronUp className="ml-2 w-5 h-5" />
                    </>
                  ) : (
                    <>
                      Book Appointment
                      <ChevronDown className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Column */}
      <div className="w-full lg:w-2/3 space-y-6">
        {/* Card 1: About Doctor */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">About Doctor</CardTitle>
            <CardDescription className="text-base text-foreground/80 leading-relaxed">
              {doctor.description || doctor.about}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-0">
            <Separator />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-muted-foreground mb-2 text-sm uppercase tracking-wider">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages?.map((lang) => (
                    <Badge key={lang} variant="outline">{lang}</Badge>
                  ))}
                  {!doctor.languages && <span className="text-sm">English</span>}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-muted-foreground mb-2 text-sm uppercase tracking-wider">Consultation Type</h4>
                <div className="flex flex-wrap gap-2">
                  {doctor.consultationType?.map((type) => (
                    <Badge key={type} variant="secondary" className="bg-emerald-50 text-emerald-700">{type}</Badge>
                  ))}
                  {!doctor.consultationType && <span className="text-sm">Clinic Visit</span>}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Availability Summary */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Availability Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 flex items-center gap-3 p-4 bg-muted rounded-xl">
                <Calendar className="w-6 h-6 text-emerald-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Next Available</p>
                  <p className="font-semibold">{availableDays[0]?.displayDate || "N/A"}</p>
                </div>
              </div>
              <div className="flex-1 flex items-center gap-3 p-4 bg-muted rounded-xl">
                <Clock className="w-6 h-6 text-emerald-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Slots</p>
                  <p className="font-semibold">{totalSlots} available this week</p>
                </div>
              </div>
            </div>
            
            {!showBooking && (
              <Alert className="bg-emerald-50 border-emerald-200">
                <AlertCircle className="h-4 w-4 text-emerald-600" />
                <AlertTitle className="text-emerald-800 font-semibold">Ready to book?</AlertTitle>
                <AlertDescription className="text-emerald-700">
                  Click the "Book Appointment" button on the left to view available time slots and schedule your consultation.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Booking Section */}
        {showBooking && (
          <div ref={bookingRef} className="pt-4 scroll-mt-24">
            <Card className="shadow-lg border-emerald-200">
              <CardHeader className="bg-emerald-50/50 border-b pb-6">
                <CardTitle className="text-2xl font-bold text-emerald-900">Select Appointment Slot</CardTitle>
                <CardDescription>Choose a convenient time for your consultation.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <SlotPicker availableDays={availableDays} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
