"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Stethoscope, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const specialties = [
  "Cardiology",
  "Dermatology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "General Physician",
  "Gynecology",
  "Gastroenterology"
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [patientLoading, setPatientLoading] = useState(false);

  // Form state
  const [specialty, setSpecialty] = useState("");
  const [experience, setExperience] = useState("");
  const [credentialUrl, setCredentialUrl] = useState("");
  const [description, setDescription] = useState("");

  // Error state
  const [errors, setErrors] = useState({});

  const handlePatientContinue = async () => {
    setPatientLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    router.push("/doctors");
  };

  const validateForm = () => {
    const newErrors = {};
    if (!specialty) newErrors.specialty = "Specialty is required";
    if (!experience) newErrors.experience = "Experience is required";
    if (!credentialUrl) newErrors.credentialUrl = "Credential URL is required";
    if (!description) newErrors.description = "Description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDoctorSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    router.push("/doctor/verification");
  };

  if (step === 1) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Welcome to MediBook
          </h1>
          <p className="text-lg text-muted-foreground">
            Tell us how you want to use the platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Patient Card */}
          <Card className="flex flex-col text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-emerald-500/20">
            <CardHeader className="flex flex-col items-center pt-10">
              <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                <User className="w-12 h-12 text-emerald-600" />
              </div>
              <CardTitle className="text-2xl mb-2">Join as a Patient</CardTitle>
              <CardDescription className="text-base h-20">
                Book appointments, consult with doctors, manage your healthcare journey.
              </CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto pb-8">
              <Button 
                onClick={handlePatientContinue}
                disabled={patientLoading}
                className="w-full h-12 text-lg bg-emerald-600 hover:bg-emerald-700"
              >
                {patientLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Continue as Patient"
                )}
              </Button>
            </CardFooter>
          </Card>

          {/* Doctor Card */}
          <Card className="flex flex-col text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-emerald-500/20">
            <CardHeader className="flex flex-col items-center pt-10">
              <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                <Stethoscope className="w-12 h-12 text-emerald-600" />
              </div>
              <CardTitle className="text-2xl mb-2">Join as a Doctor</CardTitle>
              <CardDescription className="text-base h-20">
                Create your professional profile, set your availability, provide consultations.
              </CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto pb-8">
              <Button 
                onClick={() => setStep(2)}
                className="w-full h-12 text-lg bg-emerald-600 hover:bg-emerald-700"
              >
                Continue as Doctor
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  // STEP 2
  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl">
      <Card className="border shadow-lg">
        <CardHeader className="text-center space-y-2 pb-8 pt-8">
          <CardTitle className="text-3xl font-extrabold tracking-tight">
            Complete Your Doctor Profile
          </CardTitle>
          <CardDescription className="text-lg">
            Please provide your professional details for verification.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleDoctorSubmit} className="space-y-8">
            
            <div className="space-y-2">
              <Label htmlFor="specialty" className="text-base">Medical Specialty</Label>
              <Select value={specialty} onValueChange={(val) => { setSpecialty(val); setErrors({...errors, specialty: ""}); }}>
                <SelectTrigger id="specialty" className={errors.specialty ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select your specialty" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((spec) => (
                    <SelectItem key={spec} value={spec}>
                      {spec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.specialty && <p className="text-red-500 text-sm">{errors.specialty}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience" className="text-base">Years of Experience</Label>
              <Input 
                id="experience" 
                type="number" 
                min="0"
                placeholder="e.g. 5" 
                value={experience}
                onChange={(e) => { setExperience(e.target.value); setErrors({...errors, experience: ""}); }}
                className={errors.experience ? "border-red-500" : ""}
              />
              {errors.experience && <p className="text-red-500 text-sm">{errors.experience}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="credentialUrl" className="text-base">Credential URL</Label>
              <Input 
                id="credentialUrl" 
                type="url" 
                placeholder="https://example.com/degree.pdf" 
                value={credentialUrl}
                onChange={(e) => { setCredentialUrl(e.target.value); setErrors({...errors, credentialUrl: ""}); }}
                className={errors.credentialUrl ? "border-red-500" : ""}
              />
              <p className="text-sm text-muted-foreground">
                Please provide a link to your medical degree or certification.
              </p>
              {errors.credentialUrl && <p className="text-red-500 text-sm">{errors.credentialUrl}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-base">Description</Label>
              <Textarea 
                id="description" 
                rows={4}
                placeholder="Describe your expertise, services, and approach to patient care..." 
                value={description}
                onChange={(e) => { setDescription(e.target.value); setErrors({...errors, description: ""}); }}
                className={errors.description ? "border-red-500" : ""}
              />
              {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
            </div>

            <div className="flex items-center gap-4 pt-4 border-t">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setStep(1)}
                className="w-full md:w-auto"
                disabled={loading}
              >
                Back
              </Button>
              <Button 
                type="submit" 
                className="w-full flex-1 bg-emerald-600 hover:bg-emerald-700"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit for Verification"
                )}
              </Button>
            </div>
            
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
