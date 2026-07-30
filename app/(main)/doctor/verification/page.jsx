"use client";

import { useState } from "react";
import { Mail, RefreshCcw } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VerificationStatusCard } from "./_components/verification-status-card";
import { VerificationTimeline } from "./_components/verification-timeline";
import { RequirementsCard } from "./_components/requirements-card";

export default function DoctorVerificationPage() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Local mock data
  const [verificationStatus, setVerificationStatus] = useState({
    state: "Under Review",
    lastUpdated: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' }),
    submittedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    expectedReviewTime: "2-3 Business Days"
  });

  const doctor = {
    name: "Dr. Richard James",
    specialty: "General Physician",
    experience: 5
  };

  const timeline = [
    {
      title: "Application Submitted",
      description: "Initial profile creation and application submitted.",
      status: "Completed",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString()
    },
    {
      title: "Documents Received",
      description: "All required medical and identity documents received.",
      status: "Completed",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString()
    },
    {
      title: "Profile Review",
      description: "Our team is reviewing your professional background.",
      status: "Current",
    },
    {
      title: "Medical Credential Verification",
      description: "Verifying your medical license with the respective medical council.",
      status: "Upcoming",
    },
    {
      title: "Final Approval",
      description: "Your account is verified and ready to accept appointments.",
      status: "Upcoming",
    }
  ];

  const requirements = [
    { title: "Medical Degree", description: "A valid copy of your medical degree from a recognized institution." },
    { title: "Government ID", description: "A valid passport, driver's license, or national ID card." },
    { title: "Medical License", description: "Current and active medical practice license." },
    { title: "Experience Details", description: "Verifiable work history and professional experience." },
    { title: "Professional Profile", description: "Complete profile including biography and consultation details." }
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    setVerificationStatus(prev => ({
      ...prev,
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' })
    }));
    setIsRefreshing(false);
  };

  return (
    <div className="w-full flex flex-col gap-8">
      <div>
        <PageHeader 
          title="Verification"
          backLabel="Doctor Dashboard"
          backHref="/doctor"
        />
        <div className="-mt-6 mb-2">
          <p className="text-muted-foreground">Track the progress of your account verification.</p>
        </div>
      </div>

      {/* Top Status Card */}
      <VerificationStatusCard status={verificationStatus} doctor={doctor} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Timeline */}
        <Card className="shadow-sm border-2">
          <CardContent className="pt-6">
            <VerificationTimeline timeline={timeline} />
          </CardContent>
        </Card>

        {/* Right Column: Requirements & Help */}
        <div className="space-y-8">
          <RequirementsCard requirements={requirements} />

          {/* Help Section */}
          <Card className="shadow-sm border bg-emerald-50/30">
            <CardHeader>
              <CardTitle className="text-xl">Need Help?</CardTitle>
              <CardDescription>
                If your verification takes longer than expected, please contact support.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                <Mail className="w-4 h-4 mr-2" />
                Contact Support
              </Button>
              <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing} className="flex-1">
                <RefreshCcw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh Status
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
