"use client";

import { DollarSign, Check, Mail, User, Stethoscope, Calendar, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

export function PendingPayouts({ payouts, onApprove }) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Pending Payouts</CardTitle>
        <CardDescription>Review and approve doctor payout requests.</CardDescription>
      </CardHeader>
      <CardContent>
        {payouts.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground border-2 border-dashed rounded-xl">
            No pending payout requests.
          </div>
        ) : (
          <div className="grid gap-4">
            {payouts.map((payout) => (
              <Card key={payout.id} className="border bg-muted/10 shadow-sm overflow-hidden hover:bg-muted/30 transition-colors">
                <CardContent className="p-0">
                  <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                        <DollarSign className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">{payout.doctorName}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CreditCard className="w-4 h-4" />
                          <span>${payout.amount}</span>
                          <span>•</span>
                          <span>{payout.requestedDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 mr-2">Pending</Badge>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">View Details</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>Payout Request Details</DialogTitle>
                            <DialogDescription>Review the payout request information.</DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4 py-4">
                            <div className="flex justify-between items-center bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                              <span className="font-semibold text-emerald-900">Requested Amount</span>
                              <span className="text-2xl font-extrabold text-emerald-700">${payout.amount}</span>
                            </div>
                            
                            <Separator />
                            
                            <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                <User className="w-4 h-4 text-muted-foreground" />
                                <div>
                                  <p className="text-sm font-medium">Doctor</p>
                                  <p className="text-sm text-muted-foreground">{payout.doctorName}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <Stethoscope className="w-4 h-4 text-muted-foreground" />
                                <div>
                                  <p className="text-sm font-medium">Specialty</p>
                                  <p className="text-sm text-muted-foreground">{payout.specialty}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-muted-foreground" />
                                <div>
                                  <p className="text-sm font-medium">Email</p>
                                  <p className="text-sm text-muted-foreground">{payout.doctorEmail}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <CreditCard className="w-4 h-4 text-emerald-600" />
                                <div>
                                  <p className="text-sm font-medium text-emerald-700">PayPal Email</p>
                                  <p className="text-sm font-semibold">{payout.paypalEmail}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <Calendar className="w-4 h-4 text-muted-foreground" />
                                <div>
                                  <p className="text-sm font-medium">Requested Date</p>
                                  <p className="text-sm text-muted-foreground">{payout.requestedDate}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                            <Check className="w-4 h-4 mr-1" /> Approve
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-sm">
                          <DialogHeader>
                            <DialogTitle>Approve Payout</DialogTitle>
                            <DialogDescription>
                              Approve payout of <strong>${payout.amount}</strong> for {payout.doctorName}?
                            </DialogDescription>
                          </DialogHeader>
                          <div className="flex justify-end gap-3 mt-4">
                            <DialogTrigger asChild>
                              <Button variant="outline">Cancel</Button>
                            </DialogTrigger>
                            <DialogTrigger asChild>
                              <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => onApprove(payout.id)}>
                                Approve
                              </Button>
                            </DialogTrigger>
                          </div>
                        </DialogContent>
                      </Dialog>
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
