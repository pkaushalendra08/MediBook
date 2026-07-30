"use client";

import { useState } from "react";
import { Clock, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AppointmentForm } from "./appointment-form";

export function SlotPicker({ availableDays }) {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const activeDay = availableDays[activeTabIndex];
  
  if (showForm) {
    return (
      <AppointmentForm 
        selectedDay={activeDay}
        selectedSlot={selectedSlot}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Date Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
        {availableDays.map((day, index) => {
          const slotCount = day.slots?.length || 0;
          return (
            <button
              key={index}
              disabled={slotCount === 0}
              onClick={() => {
                setActiveTabIndex(index);
                setSelectedSlot(null);
              }}
              className={`flex flex-col items-center justify-center min-w-[80px] p-3 rounded-xl border transition-all ${
                activeTabIndex === index
                  ? "bg-emerald-50 border-emerald-500 shadow-sm"
                  : "bg-background border-border hover:border-emerald-200"
              } ${slotCount === 0 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            >
              <span className={`text-xs font-medium uppercase ${activeTabIndex === index ? "text-emerald-700" : "text-muted-foreground"}`}>
                {day.date.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              <span className={`text-lg font-bold mb-1 ${activeTabIndex === index ? "text-emerald-900" : "text-foreground"}`}>
                {day.date.getDate()}
              </span>
              <Badge variant={slotCount > 0 ? (activeTabIndex === index ? "default" : "secondary") : "outline"} className={activeTabIndex === index ? "bg-emerald-600 hover:bg-emerald-600" : ""}>
                {slotCount} slots
              </Badge>
            </button>
          );
        })}
      </div>

      {/* Slots Grid */}
      <div className="pt-4">
        {activeDay.slots?.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {activeDay.slots.map((slot, index) => {
              const isSelected = selectedSlot?.startTime === slot.startTime;
              return (
                <Card 
                  key={index}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-3 flex items-center justify-center gap-2 cursor-pointer transition-all border-2 ${
                    isSelected 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm" 
                      : "border-transparent hover:border-emerald-200"
                  }`}
                >
                  <Clock className={`w-4 h-4 ${isSelected ? "text-emerald-600" : "text-muted-foreground"}`} />
                  <span className="font-medium text-sm">{slot.formatted}</span>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground">
            No available slots for this day.
          </div>
        )}
      </div>

      {/* Continue Button */}
      <div className="flex justify-end pt-4">
        <Button 
          disabled={!selectedSlot} 
          onClick={() => setShowForm(true)}
          className="bg-emerald-600 hover:bg-emerald-700 w-full md:w-auto"
        >
          Continue
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
