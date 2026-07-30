import * as z from "zod";

export const onboardingSchema = z.object({
  role: z.enum(["PATIENT", "DOCTOR"], {
    required_error: "Role is required",
  }),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number is required"),
  dob: z.string().min(1, "Date of birth is required"),
  
  // Doctor specific fields
  specialty: z.string().optional(),
  experience: z.coerce.number().optional(),
  bio: z.string().optional(),
  clinicAddress: z.string().optional(),
  consultationFee: z.coerce.number().optional(),
  
  // Patient specific fields
  bloodGroup: z.string().optional(),
  emergencyPhone: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.role === "DOCTOR") {
    if (!data.specialty) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Specialty is required", path: ["specialty"] });
    if (!data.experience) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Experience is required", path: ["experience"] });
    if (!data.bio) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Bio is required", path: ["bio"] });
    if (!data.clinicAddress) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Clinic address is required", path: ["clinicAddress"] });
    if (!data.consultationFee) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Consultation fee is required", path: ["consultationFee"] });
  }
});
