import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Stethoscope, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pricing } from "@/components/pricing";
import { features, creditBenefits, testimonials } from "@/lib/data";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-linear-to-b from-blue-50/50 to-background pt-24 pb-16 md:pt-16 md:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="flex flex-col space-y-8 text-center lg:text-left max-w-3xl mx-auto lg:mx-0">
              {/* Badge */}
              <div className="inline-flex items-center justify-center lg:justify-start">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 shadow-sm">
                   Healthcare Platform
                </Badge>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Your Health, <br className="hidden lg:block" />
                <span className="bg-linear-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                  Our Priority
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Book appointments with the best doctors easily and securely with MediBook. 
                Experience seamless healthcare management from the comfort of your home.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link href="/onboarding" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all rounded-xl">
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/doctors" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold border-2 hover:bg-muted transition-all rounded-xl">
                    Find Doctors
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content / Banner (First on mobile) */}
            <div className="order-first lg:order-last relative w-full h-87.5 sm:h-112.5 lg:h-150 rounded-3xl overflow-hidden shadow-2xl border bg-muted">
              <Image
                src="/banner1.png"
                alt="MediBook Healthcare Platform"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              How It Works
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Get started with MediBook in three simple steps. We've made it easier than ever to manage your healthcare journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="group border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 bg-card rounded-2xl h-full flex flex-col"
                >
                  <CardContent className="p-8 md:p-10 flex flex-col items-center text-center space-y-6 flex-1">
                    <div className="p-4 rounded-2xl bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">{feature.title}</h3>
                    <p className="text-base text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="w-full py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-6 flex flex-col items-center">
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm">
              Pricing Plans
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Simple and <span className="text-emerald-600">Transparent</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Choose a plan that fits your healthcare needs. Transparent pricing with no hidden fees.
            </p>
          </div>

          {/* Render our custom static Pricing component */}
          <Pricing />

          {/* Credit Benefits Card */}
          <div className="mt-12 w-full max-w-4xl mx-auto">
            <Card className="border border-border/50 shadow-md bg-card rounded-2xl overflow-hidden">
              <CardHeader className="bg-emerald-50/50 border-b border-border/50 py-8">
                <CardTitle className="text-2xl font-bold text-emerald-900 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Stethoscope className="h-8 w-8 text-emerald-600" />
                  <span>How Our Credit System Works</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {creditBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-0.5 bg-emerald-100 p-1.5 rounded-full shrink-0">
                        <Check className="h-4 w-4 text-emerald-700" />
                      </div>
                      <span className="text-base font-medium text-muted-foreground" dangerouslySetInnerHTML={{ __html: benefit }} />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-6 flex flex-col items-center">
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 shadow-sm">
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
              What Our Patients <span className="text-purple-600">Say</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Don't just take our word for it. Hear from the people who have experienced our platform firsthand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 bg-card rounded-2xl h-full flex flex-col"
              >
                <CardContent className="p-8 md:p-8 flex flex-col h-full space-y-8">
                  <p className="text-lg text-muted-foreground italic leading-relaxed flex-1">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-muted shadow-sm">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm font-medium text-muted-foreground">{testimonial.designation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 bg-background pb-24 md:pb-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-br from-blue-700 to-blue-900 rounded-[2.5rem] p-10 md:p-16 lg:p-20 text-center text-white shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8 flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Ready to Take Control of Your Health?
              </h2>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl leading-relaxed">
                Join thousands of satisfied patients. Book your first appointment today and experience modern healthcare with MediBook.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full sm:w-auto">
                <Link href="/onboarding" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-10 text-lg font-bold bg-white text-blue-900 hover:bg-gray-100 shadow-xl rounded-xl transition-all">
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/doctors" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-10 text-lg font-bold border-2 border-white/30 bg-transparent text-white hover:bg-white/10 rounded-xl transition-all">
                    Find Doctors
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
