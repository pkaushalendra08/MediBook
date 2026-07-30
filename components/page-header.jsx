import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export function PageHeader({ title, backLabel = "Back", backHref = "/" }) {
  return (
    <div className="flex flex-col gap-2 mb-8">
      <Link 
        href={backHref} 
        className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        {backLabel}
      </Link>
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
        {title}
      </h1>
    </div>
  );
}
