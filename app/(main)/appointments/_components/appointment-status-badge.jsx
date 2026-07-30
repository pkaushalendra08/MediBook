import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock } from "lucide-react";

export function AppointmentStatusBadge({ status }) {
  if (status === "Upcoming") {
    return (
      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 flex items-center gap-1">
        <Clock className="w-3 h-3" />
        Upcoming
      </Badge>
    );
  }
  if (status === "Completed") {
    return (
      <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 flex items-center gap-1">
        <CheckCircle className="w-3 h-3" />
        Completed
      </Badge>
    );
  }
  if (status === "Cancelled") {
    return (
      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 flex items-center gap-1">
        <XCircle className="w-3 h-3" />
        Cancelled
      </Badge>
    );
  }
  return <Badge>{status}</Badge>;
}
