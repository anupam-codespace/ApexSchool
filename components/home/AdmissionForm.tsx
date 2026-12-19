"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SCHOOL_CONFIG } from "@/config/school";
import {
  admissionFormSchema,
  type AdmissionFormData,
} from "@/lib/validations/admission";


export default function AdmissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionFormSchema),
    defaultValues: {
      academicSession: SCHOOL_CONFIG.academicSession,
    },
  });

  const onSubmit = async (data: AdmissionFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admission/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setIsSuccess(true);
      reset();
      toast.success(
        "Thank you for your interest! Your enquiry has been received successfully."
      );
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error(
        "Failed to submit your enquiry. Please try again or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center border border-emerald-200"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
          className="inline-flex items-center justify-center h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full mb-6"
        >
          <CheckCircle2 className="h-9 w-9" />
        </motion.div>
        <h3 className="font-heading text-2xl font-bold mb-3 text-slate-900">
          Thank You! Your Details Have Been Received
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Thank you for your interest in {SCHOOL_CONFIG.name}. Our admission team will
          soon be contacting you!
        </p>
        <Button onClick={() => setIsSuccess(false)}>Submit Another Enquiry</Button>
      </motion.div>
    );
  }

  return (
    <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl shadow-lg p-6 md:p-10">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Parent Name */}
          <div className="space-y-2">
            <Label htmlFor="parentName">
              Parent / Guardian Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="parentName"
              {...register("parentName")}
              placeholder="Enter full name"
              className={errors.parentName ? "border-destructive" : ""}
            />
            {errors.parentName && (
              <p className="text-sm text-destructive">
                {errors.parentName.message}
              </p>
            )}
          </div>

          {/* Contact Number */}
          <div className="space-y-2">
            <Label htmlFor="contactNumber">
              Contact Number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contactNumber"
              type="tel"
              maxLength={10}
              inputMode="numeric"
              {...register("contactNumber")}
              placeholder="10-digit mobile number"
              className={errors.contactNumber ? "border-destructive" : ""}
            />
            {errors.contactNumber && (
              <p className="text-sm text-destructive">
                {errors.contactNumber.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Address (Optional)</Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="your.email@example.com"
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          {/* Child Name */}
          <div className="space-y-2">
            <Label htmlFor="childName">
              Child&apos;s Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="childName"
              {...register("childName")}
              placeholder="Enter child&apos;s full name"
              className={errors.childName ? "border-destructive" : ""}
            />
            {errors.childName && (
              <p className="text-sm text-destructive">
                {errors.childName.message}
              </p>
            )}
          </div>

          {/* Class Applying For */}
          <div className="space-y-2">
            <Label htmlFor="classApplying">
              Class Applying For <span className="text-destructive">*</span>
            </Label>
            <Select
              id="classApplying"
              {...register("classApplying")}
              className={errors.classApplying ? "border-destructive" : ""}
            >
              <option value="">Select a class</option>
              {SCHOOL_CONFIG.classes.map((cls) => (
                <option key={cls.id} value={cls.name}>
                  {cls.name}
                </option>
              ))}
            </Select>
            {errors.classApplying && (
              <p className="text-sm text-destructive">
                {errors.classApplying.message}
              </p>
            )}
          </div>

          {/* Academic Session */}
          <div className="space-y-2">
            <Label htmlFor="academicSession">Academic Session</Label>
            <Input
              id="academicSession"
              {...register("academicSession")}
              placeholder={SCHOOL_CONFIG.academicSession}
              defaultValue={SCHOOL_CONFIG.academicSession}
            />
          </div>
        </div>

        {/* Additional Message */}
        <div className="space-y-2">
          <Label htmlFor="additionalMessage">
            Additional Message (Optional)
          </Label>
          <Textarea
            id="additionalMessage"
            {...register("additionalMessage")}
            placeholder="Any specific questions or requirements..."
            rows={4}
          />
        </div>

        {/* Consent */}
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="consent"
            {...register("consent")}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <Label htmlFor="consent" className="text-sm leading-relaxed">
            I agree to be contacted by {SCHOOL_CONFIG.name} regarding admission
            enquiries and understand that my information will be used in
            accordance with the school&apos;s privacy policy.{" "}
            <span className="text-destructive">*</span>
          </Label>
        </div>
        {errors.consent && (
          <p className="text-sm text-destructive">{errors.consent.message}</p>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          size="lg"
          className="w-full md:w-auto font-semibold"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Enquiry"
          )}
        </Button>
      </form>
    </div>
  );
}
