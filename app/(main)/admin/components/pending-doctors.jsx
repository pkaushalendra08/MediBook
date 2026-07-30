"use client";

import { User, Check, X, ExternalLink, Mail, Stethoscope } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

export function PendingDoctors({ doctors, onApprove, onReject }) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Pending Doctor Verifications</CardTitle>
        <CardDescription>Review and approve doctor applications.</CardDescription>
      </CardHeader>
      <CardContent>
        {doctors.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground border-2 border-dashed rounded-xl">
            No pending applications at the moment.
          </div>
        ) : (
          <div className="grid gap-4">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="flex flex-col sm:flex-row items-center justify-between p-4 border rounded-xl hover:bg-muted/30 transition-colors gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{doctor.name}</h4>
                    <p className="text-sm text-muted-foreground">{doctor.specialty} • {doctor.experience} Years Exp.</p>
                    <p className="text-xs text-muted-foreground mt-1">Submitted: {doctor.submittedDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 mr-2">Pending Review</Badge>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">View Details</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Application Details</DialogTitle>
                        <DialogDescription>Review the doctor's credentials before approval.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                            <User className="w-8 h-8 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{doctor.name}</h3>
                            <div className="flex items-center gap-1 text-muted-foreground text-sm">
                              <Mail className="w-4 h-4" /> {doctor.email}
                            </div>
                          </div>
                        </div>
                        <Separator />
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1"><Stethoscope className="w-3 h-3"/> Specialty</p>
                            <p className="font-medium">{doctor.specialty}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Experience</p>
                            <p className="font-medium">{doctor.experience} Years</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Description</p>
                          <p className="text-sm">{doctor.description}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Credential URL</p>
                          <a href={doctor.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline flex items-center gap-1 text-sm font-medium">
                            {doctor.credentialUrl} <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <div className="flex justify-end gap-3 mt-4">
                        <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => onReject(doctor.id)}>
                          <X className="w-4 h-4 mr-2" /> Reject
                        </Button>
                        <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => onApprove(doctor)}>
                          <Check className="w-4 h-4 mr-2" /> Approve
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => onApprove(doctor)}>
                    <Check className="w-4 h-4 mr-1" /> Approve
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => onReject(doctor.id)}>
                    <X className="w-4 h-4 mr-1" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
