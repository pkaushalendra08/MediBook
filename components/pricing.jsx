"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Pricing() {
  const [showToast, setShowToast] = useState(false);

  const handlePlanSelection = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const plans = [
    {
      name: "Basic",
      badge: "Starter",
      price: "₹199",
      description: "Ideal for occasional consultations.",
      features: [
        "2 Consultation Credits",
        "Basic Support",
        "Book Doctors"
      ],
      popular: false
    },
    {
      name: "Popular",
      badge: "Most Popular",
      price: "₹499",
      description: "Perfect for regular healthcare.",
      features: [
        "6 Consultation Credits",
        "Priority Booking",
        "Video Consultation",
        "Email Support"
      ],
      popular: true
    },
    {
      name: "Premium",
      badge: null,
      price: "₹999",
      description: "Best for families and frequent consultations.",
      features: [
        "15 Consultation Credits",
        "Priority Support",
        "Unlimited Booking",
        "Premium Doctors",
        "Fast Scheduling"
      ],
      popular: false
    }
  ];

  return (
    <div className="relative">
      {/* Toast Replacement */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-10">
          <div className="bg-emerald-900 text-emerald-50 px-6 py-3 rounded-xl shadow-lg font-medium text-sm">
            Payment integration removed in frontend version.
          </div>
        </div>
      )}

      <Card className="bg-linear-to-br from-emerald-50 via-white to-emerald-50/50 border-emerald-200 overflow-visible">
        <CardContent className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
            {plans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`relative flex flex-col h-full overflow-visible transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular 
                    ? "border-emerald-500 shadow-xl scale-100 lg:scale-105 z-10 hover:shadow-2xl" 
                    : "border-border shadow-sm hover:shadow-lg hover:border-emerald-300"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Badge className="bg-emerald-600 hover:bg-emerald-600 uppercase tracking-wider font-bold">
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                {!plan.popular && plan.badge && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-muted text-muted-foreground">
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="pt-8 text-center pb-4">
                  <CardTitle className="text-2xl font-bold mb-2">{plan.name}</CardTitle>
                  <div className="flex justify-center items-baseline gap-1 mb-2">
                    <span className="text-5xl font-extrabold tracking-tight">{plan.price}</span>
                  </div>
                  <CardDescription className="text-sm px-4">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex flex-col flex-1 px-8 pb-8">
                  <div className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    onClick={handlePlanSelection}
                    className={`w-full h-12 text-base font-semibold transition-all ${
                      plan.popular 
                        ? "bg-emerald-600 hover:bg-emerald-700 shadow-md hover:shadow-lg" 
                        : "bg-muted text-foreground hover:bg-muted/80 border"
                    }`}
                  >
                    Choose Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
