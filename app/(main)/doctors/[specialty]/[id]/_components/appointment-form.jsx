"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Calendar, Clock, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function AppointmentForm({ selectedDay, selectedSlot, onCancel }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [concern, setConcern] = useState("");

  const handleConfirm = async () => {
    setLoading(true);
    // Simulate booking delay
    await new Promise((res) => setTimeout(res, 1000));
    router.push("/appointments");
  };

  return (
    <div className="space-y-6">
      {/* Top Summary Card */}
      <Card className="bg-emerald-50/50 border-emerald-100">
        <CardContent className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-emerald-800">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <span className="font-medium">{selectedDay.displayDate}</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-800">
            <Clock className="w-5 h-5 text-emerald-600" />
            <span className="font-medium">{selectedSlot.formatted}</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-800">
            <CreditCard className="w-5 h-5 text-emerald-600" />
            <span className="font-medium">2 Credits</span>
          </div>
        </CardContent>
      </Card>

      {/* Form area */}
      <div className="space-y-2">
        <Textarea 
          placeholder="Describe your medical concern or what you'd like to discuss..."
          rows={4}
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          Providing details helps the doctor prepare for your consultation.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
        <Button 
          variant="outline" 
          onClick={onCancel}
          disabled={loading}
          className="flex-1 sm:flex-none"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Change Time Slot
        </Button>
        <Button 
          onClick={handleConfirm}
          disabled={loading}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Booking...
            </>
          ) : (
            "Confirm Booking"
          )}
        </Button>
      </div>
    </div>
  );
}
