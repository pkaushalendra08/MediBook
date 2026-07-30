"use client";

import { DollarSign, Calendar, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DoctorEarnings } from "./_components/doctor-earnings";
import { AppointmentsList } from "./_components/appointments-list";
import { AvailabilitySettings } from "./_components/availability-settings";

export default function DoctorDashboard() {
  return (
    <div className="w-full">
      <h1 className="text-4xl font-extrabold tracking-tight mb-8">Doctor Dashboard</h1>
      
      <Tabs defaultValue="earnings" className="flex flex-col lg:flex-row gap-8 w-full">
        {/* Left: Navigation (Vertical on Desktop, Horizontal on Mobile) */}
        <div className="w-full lg:w-64 shrink-0">
          <TabsList className="flex flex-row lg:flex-col h-auto w-full bg-background border rounded-xl overflow-x-auto lg:overflow-visible hide-scrollbar p-2 gap-2">
            
            <TabsTrigger 
              value="earnings" 
              className="w-full justify-start py-3 px-4 text-left data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm border border-transparent"
            >
              <DollarSign className="w-5 h-5 mr-3 shrink-0" />
              Earnings
            </TabsTrigger>

            <TabsTrigger 
              value="appointments" 
              className="w-full justify-start py-3 px-4 text-left data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm border border-transparent"
            >
              <Calendar className="w-5 h-5 mr-3 shrink-0" />
              Appointments
            </TabsTrigger>

            <TabsTrigger 
              value="availability" 
              className="w-full justify-start py-3 px-4 text-left data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm border border-transparent"
            >
              <Clock className="w-5 h-5 mr-3 shrink-0" />
              Availability
            </TabsTrigger>

          </TabsList>
        </div>

        {/* Right: Tab Content */}
        <div className="flex-1 min-w-0">
          <TabsContent value="earnings" className="m-0 border-none p-0 outline-none">
            <DoctorEarnings />
          </TabsContent>
          
          <TabsContent value="appointments" className="m-0 border-none p-0 outline-none">
            <AppointmentsList />
          </TabsContent>

          <TabsContent value="availability" className="m-0 border-none p-0 outline-none">
            <AvailabilitySettings />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
