import { z } from "zod";

export const admissionFormSchema = z.object({
  parentName: z.string().min(2, "Parent/Guardian name is required"),
  contactNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(val),
      "Please enter a valid @gmail.com email address"
    ),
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
