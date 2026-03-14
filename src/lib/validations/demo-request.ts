import { z } from "zod";

export const demoRequestSoftwareOptions = [
  "Dentrix",
  "Open Dental",
  "Curve Dental",
  "Eaglesoft",
  "Practice-Web",
  "Spreadsheet / Manual workflows",
  "Other"
] as const;

const isValidUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export const demoRequestSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(80),
  lastName: z.string().trim().min(1, "Last name is required.").max(80),
  workEmail: z.string().trim().min(1, "Work email is required.").email("Enter a valid email."),
  phoneNumber: z.string().trim().min(1, "Phone number is required.").max(40),
  practiceName: z.string().trim().min(1, "Practice name is required.").max(160),
  websiteUrl: z
    .string()
    .trim()
    .max(2048, "Website URL is too long.")
    .refine((value) => value === "" || isValidUrl(value), {
      message: "Enter a valid website URL."
    }),
  currentSoftware: z
    .string()
    .trim()
    .min(1, "Please select your current software.")
    .max(120),
  isNewBusiness: z.boolean().default(false)
});

export type DemoRequestFormValues = z.infer<typeof demoRequestSchema>;
