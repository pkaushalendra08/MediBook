import { Calendar, Users, Activity } from "lucide-react";

export const features = [
  {
    title: "Find Best Doctors",
    description: "Search and filter through our extensive list of qualified and experienced healthcare professionals.",
    icon: Users,
  },
  {
    title: "Easy Scheduling",
    description: "Book appointments instantly online, 24/7. No more waiting on hold or calling during office hours.",
    icon: Calendar,
  },
  {
    title: "Track Your Health",
    description: "Keep all your medical records and appointment history securely in one convenient place.",
    icon: Activity,
  },
];

export const creditBenefits = [
  "Book up to 5 appointments per month",
  "Priority customer support 24/7",
  "Free initial consultation with general physicians",
  "Access to premium health articles and resources",
  "Reminders and notifications for all your appointments"
];

export const testimonials = [
  {
    name: "Sarah Johnson",
    designation: "Patient",
    content: "MediBook made finding a specialist so easy. The booking process was seamless, and I didn't have to wait on hold for ages. Highly recommended!",
    image: "/testimonials/testimonial1.jpg"
  },
  {
    name: "Michael Chen",
    designation: "Patient",
    content: "I love being able to track all my appointments in one place. The reminders are a lifesaver, especially with my busy schedule.",
    image: "/testimonials/testimonial2.jpg"
  },
  {
    name: "Emily Rodriguez",
    designation: "Patient",
    content: "The premium benefits are totally worth it. Priority support helped me resolve an issue with my booking within minutes.",
    image: "/testimonials/testimonial3.jpg"
  }
];

export const mockDoctors = [
  {
    id: "1",
    name: "Dr. Richard James",
    specialty: "General physician",
    experience: 5,
    qualification: "MBBS, MD",
    description: "Dr. Richard James has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
    imageUrl: "https://randomuser.me/api/portraits/men/1.jpg",
    verified: true,
    rating: 4.8,
    consultationFee: 50,
    availability: true,
    languages: ["English", "Spanish"],
    consultationType: ["Video Consult", "Clinic Visit"]
  },
  {
    id: "2",
    name: "Dr. Emily Smith",
    specialty: "Gynecologist",
    experience: 8,
    qualification: "MBBS, MS",
    description: "Dr. Emily Smith is dedicated to providing compassionate care for women at every stage of life, offering comprehensive gynecological and obstetric services.",
    imageUrl: "https://randomuser.me/api/portraits/women/2.jpg",
    verified: true,
    rating: 4.9,
    consultationFee: 70,
    availability: true,
    languages: ["English", "French"],
    consultationType: ["Video Consult"]
  },
  {
    id: "3",
    name: "Dr. Sarah Patel",
    specialty: "Dermatologist",
    experience: 6,
    qualification: "MBBS, DDVL",
    description: "Dr. Sarah Patel specializes in medical and cosmetic dermatology, helping patients achieve healthy, beautiful skin through personalized treatment plans.",
    imageUrl: "https://randomuser.me/api/portraits/women/3.jpg",
    verified: true,
    rating: 4.7,
    consultationFee: 60,
    availability: false,
    languages: ["English", "Hindi"],
    consultationType: ["Clinic Visit"]
  },
  {
    id: "4",
    name: "Dr. Michael Chen",
    specialty: "Pediatrician",
    experience: 10,
    qualification: "MBBS, MD - Pediatrics",
    description: "Dr. Michael Chen is a compassionate pediatrician who provides exceptional medical care for infants, children, and adolescents, focusing on their overall well-being.",
    imageUrl: "https://randomuser.me/api/portraits/men/4.jpg",
    verified: true,
    rating: 4.9,
    consultationFee: 65,
    availability: true,
    languages: ["English", "Mandarin"],
    consultationType: ["Video Consult", "Clinic Visit"]
  },
  {
    id: "5",
    name: "Dr. Lisa Wong",
    specialty: "Neurologist",
    experience: 12,
    qualification: "MBBS, DM - Neurology",
    description: "Dr. Lisa Wong is a highly experienced neurologist specializing in the diagnosis and treatment of complex neurological disorders, committed to improving patient outcomes.",
    imageUrl: "https://randomuser.me/api/portraits/women/5.jpg",
    verified: true,
    rating: 4.6,
    consultationFee: 90,
    availability: true,
    languages: ["English"],
    consultationType: ["Video Consult", "Clinic Visit"]
  },
  {
    id: "6",
    name: "Dr. James Wilson",
    specialty: "Gastroenterologist",
    experience: 7,
    qualification: "MBBS, DM - Gastroenterology",
    description: "Dr. James Wilson offers expert care in gastroenterology, utilizing advanced diagnostic and therapeutic procedures to manage digestive health conditions effectively.",
    imageUrl: "https://randomuser.me/api/portraits/men/6.jpg",
    verified: false,
    rating: 4.5,
    consultationFee: 80,
    availability: false,
    languages: ["English"],
    consultationType: ["Clinic Visit"]
  }
];

export const mockAppointments = [
  {
    id: "APT-1001",
    doctorId: "1",
    doctorName: "Dr. Richard James",
    doctorImage: "https://randomuser.me/api/portraits/men/1.jpg",
    specialty: "General physician",
    appointmentDate: new Date(new Date().setDate(new Date().getDate() + 2)).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }),
    appointmentTime: "10:30 AM",
    status: "Upcoming",
    consultationType: "Video Consultation",
    notes: "Follow up on recent blood test results and general health checkup.",
  },
  {
    id: "APT-1002",
    doctorId: "2",
    doctorName: "Dr. Emily Smith",
    doctorImage: "https://randomuser.me/api/portraits/women/2.jpg",
    specialty: "Gynecologist",
    appointmentDate: new Date(new Date().setDate(new Date().getDate() - 5)).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }),
    appointmentTime: "02:00 PM",
    status: "Completed",
    consultationType: "Clinic Visit",
    notes: "Routine checkup and consultation.",
  },
  {
    id: "APT-1003",
    doctorId: "5",
    doctorName: "Dr. Lisa Wong",
    doctorImage: "https://randomuser.me/api/portraits/women/5.jpg",
    specialty: "Neurologist",
    appointmentDate: new Date(new Date().setDate(new Date().getDate() + 5)).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }),
    appointmentTime: "11:00 AM",
    status: "Cancelled",
    consultationType: "Video Consultation",
    notes: "Migraine consultation. Patient requested to reschedule.",
  },
];

export const pricingPlans = [
  {
    id: "basic",
    name: "Basic",
    price: "0",
    interval: "month",
    description: "Perfect for individuals who need occasional medical advice.",
    features: [
      "Access to general physicians",
      "1 appointment per month",
      "Standard customer support",
      "Basic health records storage",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "29",
    interval: "month",
    description: "Ideal for families and those needing regular specialist care.",
    features: [
      "Access to all specialists",
      "Unlimited appointments",
      "Priority 24/7 customer support",
      "Advanced health records & analytics",
      "Free initial consultation",
    ],
    buttonText: "Upgrade to Premium",
    popular: true,
  },
];

import { Brain, Bone, Bug, Baby, UserCog, Stethoscope, Smile } from "lucide-react";

export const specialtiesData = [
  { id: "general-physician", name: "General physician", icon: Stethoscope },
  { id: "gynecologist", name: "Gynecologist", icon: UserCog },
  { id: "dermatologist", name: "Dermatologist", icon: Bug },
  { id: "pediatrician", name: "Pediatrician", icon: Baby },
  { id: "neurologist", name: "Neurologist", icon: Brain },
  { id: "gastroenterologist", name: "Gastroenterologist", icon: Activity },
  { id: "orthopedics", name: "Orthopedics", icon: Bone },
  { id: "dentist", name: "Dentist", icon: Smile },
];

export const mockDoctorEarnings = {
  availableCredits: 450,
  availablePayout: 1250,
  monthlyIncome: 3400,
  completedAppointments: 124,
  averagePerMonth: 2800,
};

export const mockPayouts = [
  { id: 1, date: "2023-10-15", amount: 1500, status: "Completed" },
  { id: 2, date: "2023-10-28", amount: 800, status: "Processing" },
  { id: 3, date: "2023-09-10", amount: 1200, status: "Completed" },
];

export const mockDoctorAppointments = [
  { id: "apt-1", patientName: "Sarah Johnson", date: "2023-11-05", time: "10:00 AM", type: "Video Consultation", status: "Upcoming", patientImage: "https://randomuser.me/api/portraits/women/44.jpg" },
  { id: "apt-2", patientName: "Michael Chen", date: "2023-11-06", time: "02:30 PM", type: "Clinic Visit", status: "Upcoming", patientImage: "https://randomuser.me/api/portraits/men/32.jpg" },
];

export const mockDoctorSlots = [
  { id: "slot-1", startTime: "09:00", endTime: "10:00" },
  { id: "slot-2", startTime: "10:30", endTime: "11:30" },
  { id: "slot-3", startTime: "14:00", endTime: "15:00" },
];

