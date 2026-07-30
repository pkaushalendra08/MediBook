import { CheckCircle2, Circle } from "lucide-react";

export function VerificationTimeline({ timeline }) {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold mb-4">Verification Progress</h3>
      <div className="relative border-l-2 border-muted ml-3 space-y-8">
        {timeline.map((step, index) => {
          const isCompleted = step.status === "Completed";
          const isCurrent = step.status === "Current";
          
          return (
            <div key={index} className="relative pl-8">
              <div className="absolute -left-[11px] bg-background">
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 bg-background" />
                ) : isCurrent ? (
                  <Circle className="w-5 h-5 text-blue-600 fill-blue-100 bg-background" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground bg-background" />
                )}
              </div>
              <div className={`flex flex-col ${isCurrent ? "" : "opacity-70"}`}>
                <h4 className={`font-semibold ${isCurrent ? "text-blue-700" : isCompleted ? "text-emerald-700" : "text-muted-foreground"}`}>
                  {step.title}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                {step.date && <span className="text-xs font-medium text-muted-foreground mt-2">{step.date}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
