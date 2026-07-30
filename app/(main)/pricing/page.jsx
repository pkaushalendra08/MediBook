"use client";

import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Pricing } from "@/components/pricing";

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Section 1: Back Button */}
      <div className="mb-12">
        <Link 
          href="/" 
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>

      {/* Section 2: Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
        <Badge variant="outline" className="mb-6 border-emerald-200 text-emerald-700 bg-emerald-50/50 flex items-center gap-1.5 uppercase tracking-widest">
          <Shield className="w-3.5 h-3.5" />
          Affordable Healthcare
        </Badge>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-emerald-950 via-emerald-800 to-emerald-600 bg-clip-text text-transparent">
          Simple, Transparent Pricing
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Choose the perfect consultation package that fits your healthcare needs with no hidden fees or long-term commitments.
        </p>
      </div>

      {/* Section 3: Pricing Component */}
      <div className="mb-24">
        <Pricing />
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mt-20 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Find answers to common questions about our pricing.</p>
        </div>
        
        <div className="grid gap-6">
          <div className="p-6 border rounded-2xl bg-card">
            <h3 className="font-semibold text-lg mb-2">Can I change my plan later?</h3>
            <p className="text-muted-foreground">Yes, you can upgrade or downgrade your plan at any time from your account settings. Prorated charges will apply.</p>
          </div>
          <div className="p-6 border rounded-2xl bg-card">
            <h3 className="font-semibold text-lg mb-2">What are consultation credits?</h3>
            <p className="text-muted-foreground">Credits are used to book appointments. One credit equals one standard consultation session with any available doctor.</p>
          </div>
          <div className="p-6 border rounded-2xl bg-card">
            <h3 className="font-semibold text-lg mb-2">Are there any hidden fees?</h3>
            <p className="text-muted-foreground">No. Our pricing is 100% transparent. The price you see is exactly what you pay, with no surprise charges.</p>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t">
          <h2 className="text-xl font-semibold mb-2">Still have questions?</h2>
          <p className="text-muted-foreground">
            Contact our support team at <a href="mailto:support@medimeet.com" className="text-emerald-600 hover:underline font-medium">support@medimeet.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
