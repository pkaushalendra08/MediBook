"use client";

import { useState } from "react";
import { Clock, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockDoctorSlots } from "@/lib/data";

export function AvailabilitySettings() {
  const [slots, setSlots] = useState(mockDoctorSlots);
  const [showForm, setShowForm] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");

  const handleSaveSlot = (e) => {
    e.preventDefault();
    if (!startTime || !endTime) {
      setError("Please select both start and end times.");
      return;
    }
    
    if (endTime <= startTime) {
      setError("End time must be after start time.");
      return;
    }

    const newSlot = {
      id: `slot-${Date.now()}`,
      startTime,
      endTime
    };

    setSlots([...slots, newSlot].sort((a, b) => a.startTime.localeCompare(b.startTime)));
    setStartTime("");
    setEndTime("");
    setShowForm(false);
    setError("");
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-emerald-600" />
              <CardTitle className="text-2xl font-bold">Availability Settings</CardTitle>
            </div>
            <CardDescription>Manage your daily consultation schedule and time slots.</CardDescription>
          </div>
          {!showForm && (
            <Button onClick={() => setShowForm(true)} className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto shrink-0">
              <Plus className="w-4 h-4 mr-2" />
              Add Availability
            </Button>
          )}
        </CardHeader>
        
        <CardContent>
          {showForm && (
            <Card className="mb-8 border-emerald-200 bg-emerald-50/30">
              <CardContent className="p-6">
                <h4 className="font-semibold text-lg mb-4 text-emerald-900">Add New Slot</h4>
                <form onSubmit={handleSaveSlot} className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 space-y-2">
                      <Label htmlFor="startTime">Start Time</Label>
                      <Input 
                        id="startTime" 
                        type="time" 
                        value={startTime}
                        onChange={(e) => { setStartTime(e.target.value); setError(""); }}
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <Label htmlFor="endTime">End Time</Label>
                      <Input 
                        id="endTime" 
                        type="time" 
                        value={endTime}
                        onChange={(e) => { setEndTime(e.target.value); setError(""); }}
                      />
                    </div>
                  </div>
                  
                  {error && <p className="text-sm text-red-500">{error}</p>}
                  
                  <div className="flex gap-3 justify-end pt-2">
                    <Button type="button" variant="outline" onClick={() => { setShowForm(false); setError(""); }}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">
                      Save Slot
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="space-y-4">
            <h4 className="font-semibold text-lg border-b pb-2">Current Slots</h4>
            {slots.length > 0 ? (
              <div className="flex flex-wrap gap-4">
                {slots.map((slot) => (
                  <Badge key={slot.id} variant="outline" className="border-emerald-200 bg-emerald-50/50 flex items-center gap-2">
                    <Clock className="w-3 h-3 text-emerald-600" />
                    {slot.startTime} <span className="text-muted-foreground mx-1">→</span> {slot.endTime}
                  </Badge>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground border-2 border-dashed rounded-xl">
                No availability slots configured.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
