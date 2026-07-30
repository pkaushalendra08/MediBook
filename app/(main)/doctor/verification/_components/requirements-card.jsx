import { CheckCircle2, FileCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function RequirementsCard({ requirements }) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-emerald-600" />
          <CardTitle className="text-xl font-bold">Verification Requirements</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {requirements.map((req, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg border bg-muted/20">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <h4 className="font-semibold">{req.title}</h4>
                <p className="text-sm text-muted-foreground">{req.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
