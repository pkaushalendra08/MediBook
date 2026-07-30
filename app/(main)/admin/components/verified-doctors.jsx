"use client";

import { useState } from "react";
import { User, Search, Ban, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function VerifiedDoctors({ doctors, onToggleStatus }) {
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((doc) => {
    const term = search.toLowerCase();
    return (
      doc.name.toLowerCase().includes(term) ||
      doc.specialty.toLowerCase().includes(term) ||
      doc.email.toLowerCase().includes(term)
    );
  });

  const handleToggle = (id, currentStatus) => {
    if (window.confirm(`Are you sure you want to ${currentStatus ? 'suspend' : 'reinstate'} this doctor?`)) {
      onToggleStatus(id);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <CardTitle className="text-2xl font-bold">Manage Doctors</CardTitle>
          <CardDescription>View and manage all verified doctors.</CardDescription>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search name, specialty, email..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        {filteredDoctors.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground border-2 border-dashed rounded-xl">
            No doctors found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="overflow-hidden border shadow-sm">
                <CardContent className="p-0">
                  <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                      <User className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-lg truncate">{doctor.name}</h4>
                      <p className="text-sm text-muted-foreground truncate">{doctor.specialty}</p>
                      <p className="text-xs text-muted-foreground truncate">{doctor.email}</p>
                    </div>
                    <div className="flex flex-col gap-2 w-full sm:w-auto shrink-0 mt-2 sm:mt-0">
                      {doctor.active ? (
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 justify-center w-full">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Active
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 justify-center w-full">
                          <Ban className="w-3 h-3 mr-1" /> Suspended
                        </Badge>
                      )}
                      
                      <Button 
                        variant={doctor.active ? "outline" : "default"} 
                        size="sm" 
                        className={doctor.active ? "text-red-600 hover:text-red-700 hover:bg-red-50" : "bg-emerald-600 hover:bg-emerald-700"}
                        onClick={() => handleToggle(doctor.id, doctor.active)}
                      >
                        {doctor.active ? "Suspend" : "Reinstate"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
