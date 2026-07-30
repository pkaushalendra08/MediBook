"use client";

import { useState } from "react";
import { ShieldCheck, AlertCircle, Users, CreditCard } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/page-header";
import { PendingDoctors } from "./components/pending-doctors";
import { VerifiedDoctors } from "./components/verified-doctors";
import { PendingPayouts } from "./components/pending-payouts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2 } from "lucide-react";

const initialPendingDoctors = [
  {
    id: "doc-pending-1",
    name: "Dr. Amanda Rivera",
    email: "amanda.rivera@example.com",
    specialty: "Dermatologist",
    experience: 8,
    credentialUrl: "https://example.com/credentials/amanda",
    description: "Experienced dermatologist specializing in cosmetic and medical procedures.",
    submittedDate: "2023-11-10"
  },
  {
    id: "doc-pending-2",
    name: "Dr. James Wilson",
    email: "james.wilson@example.com",
    specialty: "Cardiologist",
    experience: 15,
    credentialUrl: "https://example.com/credentials/james",
    description: "Board certified cardiologist with extensive research background.",
    submittedDate: "2023-11-12"
  }
];

const initialVerifiedDoctors = [
  {
    id: "doc-verified-1",
    name: "Dr. Richard James",
    email: "richard.james@example.com",
    specialty: "General Physician",
    active: true,
  },
  {
    id: "doc-verified-2",
    name: "Dr. Emily Smith",
    email: "emily.smith@example.com",
    specialty: "Gynecologist",
    active: true,
  },
  {
    id: "doc-verified-3",
    name: "Dr. Michael Chen",
    email: "michael.chen@example.com",
    specialty: "Pediatrician",
    active: false,
  }
];

const initialPayouts = [
  {
    id: "pay-1",
    doctorName: "Dr. Richard James",
    doctorEmail: "richard.james@example.com",
    specialty: "General Physician",
    paypalEmail: "richard.finance@example.com",
    amount: 1250,
    requestedDate: "2023-11-14",
    status: "Pending"
  },
  {
    id: "pay-2",
    doctorName: "Dr. Emily Smith",
    doctorEmail: "emily.smith@example.com",
    specialty: "Gynecologist",
    paypalEmail: "emily.s.doc@example.com",
    amount: 3400,
    requestedDate: "2023-11-15",
    status: "Pending"
  }
];

export default function AdminDashboardPage() {
  const [pendingDoctors, setPendingDoctors] = useState(initialPendingDoctors);
  const [verifiedDoctors, setVerifiedDoctors] = useState(initialVerifiedDoctors);
  const [payouts, setPayouts] = useState(initialPayouts);
  const [alertMsg, setAlertMsg] = useState("");

  const showAlert = (msg) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(""), 3000);
  };

  const handleApproveDoctor = (doctor) => {
    setPendingDoctors(prev => prev.filter(d => d.id !== doctor.id));
    setVerifiedDoctors(prev => [
      {
        id: doctor.id,
        name: doctor.name,
        email: doctor.email,
        specialty: doctor.specialty,
        active: true
      },
      ...prev
    ]);
    showAlert(`${doctor.name} has been approved and verified.`);
  };

  const handleRejectDoctor = (id) => {
    const doc = pendingDoctors.find(d => d.id === id);
    setPendingDoctors(prev => prev.filter(d => d.id !== id));
    if (doc) showAlert(`${doc.name}'s application has been rejected.`);
  };

  const handleToggleDoctorStatus = (id) => {
    setVerifiedDoctors(prev => prev.map(d => {
      if (d.id === id) {
        return { ...d, active: !d.active };
      }
      return d;
    }));
  };

  const handleApprovePayout = (id) => {
    const payout = payouts.find(p => p.id === id);
    setPayouts(prev => prev.filter(p => p.id !== id));
    if (payout) showAlert(`Payout of $${payout.amount} approved for ${payout.doctorName}.`);
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <PageHeader 
          title="Admin Settings"
        />
        <div className="-mt-6 flex items-center gap-2 text-emerald-700">
          <ShieldCheck className="w-5 h-5" />
          <span className="font-semibold text-lg">System Administration</span>
        </div>
      </div>

      {alertMsg && (
        <div className="mb-6 animate-in fade-in slide-in-from-top-4">
          <Alert className="bg-emerald-50 border-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <AlertTitle className="text-emerald-800">Success</AlertTitle>
            <AlertDescription className="text-emerald-700">
              {alertMsg}
            </AlertDescription>
          </Alert>
        </div>
      )}

      <Tabs defaultValue="pending" className="flex flex-col lg:flex-row gap-8 w-full">
        {/* Left: Navigation */}
        <div className="w-full lg:w-64 shrink-0">
          <TabsList className="flex flex-row lg:flex-col h-auto w-full bg-background border rounded-xl overflow-x-auto lg:overflow-visible hide-scrollbar p-2 gap-2">
            
            <TabsTrigger 
              value="pending" 
              className="w-full justify-start py-3 px-4 text-left data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm border border-transparent"
            >
              <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
              Pending Verification
              {pendingDoctors.length > 0 && (
                <span className="ml-auto bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {pendingDoctors.length}
                </span>
              )}
            </TabsTrigger>

            <TabsTrigger 
              value="doctors" 
              className="w-full justify-start py-3 px-4 text-left data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm border border-transparent"
            >
              <Users className="w-5 h-5 mr-3 shrink-0" />
              Doctors
            </TabsTrigger>

            <TabsTrigger 
              value="payouts" 
              className="w-full justify-start py-3 px-4 text-left data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm border border-transparent"
            >
              <CreditCard className="w-5 h-5 mr-3 shrink-0" />
              Payouts
              {payouts.length > 0 && (
                <span className="ml-auto bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {payouts.length}
                </span>
              )}
            </TabsTrigger>

          </TabsList>
        </div>

        {/* Right: Content */}
        <div className="flex-1 min-w-0">
          <TabsContent value="pending" className="m-0 border-none p-0 outline-none">
            <PendingDoctors 
              doctors={pendingDoctors} 
              onApprove={handleApproveDoctor} 
              onReject={handleRejectDoctor} 
            />
          </TabsContent>
          
          <TabsContent value="doctors" className="m-0 border-none p-0 outline-none">
            <VerifiedDoctors 
              doctors={verifiedDoctors} 
              onToggleStatus={handleToggleDoctorStatus} 
            />
          </TabsContent>

          <TabsContent value="payouts" className="m-0 border-none p-0 outline-none">
            <PendingPayouts 
              payouts={payouts} 
              onApprove={handleApprovePayout} 
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
