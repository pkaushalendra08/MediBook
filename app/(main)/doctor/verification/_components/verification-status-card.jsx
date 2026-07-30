import { ShieldCheck, Clock3, ShieldAlert, BadgeCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function VerificationStatusCard({ status, doctor }) {
  const getStatusConfig = (statusString) => {
    switch (statusString) {
      case "Verified":
        return {
          icon: ShieldCheck,
          color: "text-emerald-600",
          bgColor: "bg-emerald-100",
          badgeClass: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
          title: "Account Verified",
          description: "Your professional profile has been approved."
        };
      case "Rejected":
        return {
          icon: ShieldAlert,
          color: "text-red-600",
          bgColor: "bg-red-100",
          badgeClass: "bg-red-100 text-red-800 hover:bg-red-100",
          title: "Verification Rejected",
          description: "We could not verify your medical credentials."
        };
      case "Pending":
        return {
          icon: Clock3,
          color: "text-amber-600",
          bgColor: "bg-amber-100",
          badgeClass: "bg-amber-100 text-amber-800 hover:bg-amber-100",
          title: "Application Pending",
          description: "Your application is waiting in the queue."
        };
      case "Under Review":
      default:
        return {
          icon: BadgeCheck,
          color: "text-blue-600",
          bgColor: "bg-blue-100",
          badgeClass: "bg-blue-100 text-blue-800 hover:bg-blue-100",
          title: "Profile Under Review",
          description: "Our medical team is verifying your submitted documents."
        };
    }
  };

  const config = getStatusConfig(status.state);
  const StatusIcon = config.icon;

  return (
    <Card className="overflow-hidden border-2 shadow-sm">
      <div className={`${config.bgColor} p-8 flex flex-col items-center justify-center text-center`}>
        <div className={`w-24 h-24 rounded-full bg-white/50 flex items-center justify-center mb-4 ${config.color}`}>
          <StatusIcon className="w-12 h-12" />
        </div>
        <h2 className={`text-2xl font-bold mb-2 ${config.color}`}>{config.title}</h2>
        <p className="text-foreground/80 max-w-md">{config.description}</p>
        <div className="mt-4">
          <Badge variant="secondary" className={config.badgeClass}>
            Status: {status.state}
          </Badge>
        </div>
        <p className="text-xs text-foreground/60 mt-4 font-medium">Last updated: {status.lastUpdated}</p>
      </div>

      <CardContent className="p-6">
        <h3 className="font-bold text-lg mb-4">Doctor Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Name</p>
            <p className="font-semibold">{doctor.name}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Specialty</p>
            <p className="font-semibold">{doctor.specialty}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Experience</p>
            <p className="font-semibold">{doctor.experience} Years</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Submitted Date</p>
            <p className="font-semibold">{status.submittedDate}</p>
          </div>
        </div>
        
        <Separator className="my-6" />
        
        <div>
          <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Expected Review Time</p>
          <p className="font-semibold">{status.expectedReviewTime}</p>
          <p className="text-sm text-muted-foreground mt-2 bg-muted p-3 rounded-lg border">
            We manually verify all medical credentials to ensure patient safety. This process typically takes between 2-3 business days. You will receive an email notification once the review is complete.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
