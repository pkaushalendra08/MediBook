import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-3xl bg-muted/30">
      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
        <Calendar className="w-10 h-10 text-emerald-600" />
      </div>
      <h3 className="text-2xl font-bold mb-2">No Appointments Yet</h3>
      <p className="text-muted-foreground mb-8 max-w-sm">
        Book your first consultation to see it here.
      </p>
      <Link href="/doctors">
        <Button className="bg-emerald-600 hover:bg-emerald-700 h-12 px-8 text-base">
          Find Doctors
        </Button>
      </Link>
    </div>
  );
}
