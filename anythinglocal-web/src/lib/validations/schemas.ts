import { z } from "zod";

export const loginPhoneSchema = z.object({
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
});

export const loginEmailSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const otpSchema = z.object({
  otp: z.string().length(6, "Enter the 6-digit OTP sent to your mobile"),
});

export const registerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  location: z.string().min(2, "Please select your locality"),
  roles: z
    .array(z.enum(["customer", "worker", "business", "employer"]))
    .min(1, "Select at least one account role"),
});

export const requirementSchema = z.object({
  title: z.string().min(6, "Describe your requirement in at least 6 characters"),
  category: z.string().min(1, "Please select a category"),
  description: z
    .string()
    .min(20, "Provide at least 20 characters of detail so providers can quote accurately"),
  location: z.string().min(2, "Enter your locality"),
  requiredDate: z.string().min(1, "Select a required date"),
  budgetMin: z.coerce.number().min(100, "Minimum budget must be at least ₹100"),
  budgetMax: z.coerce.number().min(100, "Maximum budget must be at least ₹100"),
  contactPreference: z.enum(["phone", "whatsapp", "in_app"]),
});

export const jobPostSchema = z.object({
  title: z.string().min(6, "Enter a clear job title"),
  workerCategory: z.string().min(1, "Select a worker category"),
  workersRequired: z.coerce.number().min(1, "At least 1 worker is required").max(500),
  location: z.string().min(2, "Enter job site location"),
  wageAmount: z.coerce.number().min(200, "Enter a valid wage amount"),
  wageType: z.enum(["daily", "hourly", "project"]),
  duration: z.string().min(2, "Specify work duration (e.g. 10 Days)"),
  startDate: z.string().min(1, "Select a starting date"),
  workingHours: z.string().min(3, "Specify working hours"),
  requiredExperience: z.string().min(2, "Specify required experience"),
  jobType: z.enum(["Daily Wage", "Contract", "Full-Time", "Project Workforce"]),
  description: z.string().min(20, "Add detailed job scope and site instructions"),
});

export const jobApplicationSchema = z.object({
  expectedWage: z.coerce.number().min(100, "Enter your expected wage"),
  experienceYears: z.coerce.number().min(0).max(50),
  availableFrom: z.string().min(1, "Select when you can start"),
  message: z.string().min(10, "Add a brief note about your skills and past work"),
});

export const enquirySchema = z.object({
  name: z.string().min(2, "Enter your name"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  serviceDate: z.string().optional(),
  message: z.string().min(10, "Tell the provider what you need"),
});

export type LoginPhoneValues = z.infer<typeof loginPhoneSchema>;
export type LoginEmailValues = z.infer<typeof loginEmailSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type RequirementValues = z.infer<typeof requirementSchema>;
export type JobPostValues = z.infer<typeof jobPostSchema>;
export type JobApplicationValues = z.infer<typeof jobApplicationSchema>;
export type EnquiryValues = z.infer<typeof enquirySchema>;
