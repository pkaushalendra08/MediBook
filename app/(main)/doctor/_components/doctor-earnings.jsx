"use client";

import { useState } from "react";
import { DollarSign, Coins, TrendingUp, BarChart3, CreditCard, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mockDoctorEarnings, mockPayouts } from "@/lib/data";

export function DoctorEarnings() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequestPayout = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setLoading(true);
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setIsDialogOpen(false);
    setEmail("");
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">Completed</Badge>;
      case "Processing":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Processing</Badge>;
      case "Rejected":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <DollarSign className="w-8 h-8 text-emerald-600" />
          Earnings Overview
        </h2>
        <p className="text-muted-foreground">Manage your earnings, view statistics, and request payouts.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-emerald-50/50 border-emerald-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Credits</CardTitle>
            <Coins className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-900">{mockDoctorEarnings.availableCredits}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month Earnings</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${mockDoctorEarnings.monthlyIncome}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Consultations</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockDoctorEarnings.completedAppointments}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Monthly Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${mockDoctorEarnings.averagePerMonth}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Available Payout Card */}
        <Card className="md:col-span-1 flex flex-col justify-between border-2 border-emerald-500/20 shadow-md">
          <CardHeader>
            <CardTitle>Available for Payout</CardTitle>
            <CardDescription>Your current available balance ready to be withdrawn.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-5xl font-extrabold text-emerald-600">
              ${mockDoctorEarnings.availablePayout}
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 text-lg">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Request Payout
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Request Payout</DialogTitle>
                  <DialogDescription>
                    Enter your PayPal email to request a withdrawal of ${mockDoctorEarnings.availablePayout}.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleRequestPayout} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">PayPal Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="doctor@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} disabled={loading}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Submit Request"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Payout History */}
        <Card className="md:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Payout History</CardTitle>
            <CardDescription>Recent withdrawals and their current status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 rounded-t-lg">
                  <tr>
                    <th className="px-4 py-3 font-medium rounded-tl-lg">Date</th>
                    <th className="px-4 py-3 font-medium">Amount</th>
                    <th className="px-4 py-3 font-medium rounded-tr-lg">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {mockPayouts.map((payout) => (
                    <tr key={payout.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-4">{payout.date}</td>
                      <td className="px-4 py-4 font-medium">${payout.amount}</td>
                      <td className="px-4 py-4">{getStatusBadge(payout.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
