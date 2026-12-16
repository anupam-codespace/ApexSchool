import { z } from "zod";
import { validateIndianMobile } from "@/lib/utils";

export const admissionFormSchema = z.object({
  parentName: z.string().min(2, "Parent/Guardian name is required"),
  contactNumber: z
    .string()
    .min(10, "Contact number is required")
    .refine((val) => validateIndianMobile(val), {
      message: "Please enter a valid Indian mobile number",
    }),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  childName: z.string().min(2, "Child's name is required"),
  classApplying: z.string().min(1, "Please select a class"),
  academicSession: z.string().optional(),
  additionalMessage: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms to continue",
  }),
});

export type AdmissionFormData = z.infer<typeof admissionFormSchema>;

export interface AdmissionFormSubmission extends AdmissionFormData {
  submittedAt: string;
}
