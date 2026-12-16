import { NextRequest, NextResponse } from "next/server";
import { admissionFormSchema } from "@/lib/validations/admission";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Server-side validation
    const validationResult = admissionFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: validationResult.error.format() },
        { status: 400 }
      );
    }

    const {
      parentName,
      contactNumber,
      email,
      childName,
      classApplying,
      academicSession,
      additionalMessage,
    } = validationResult.data;

    // Check if Google Apps Script URL is configured
    const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

    if (!appsScriptUrl) {
      // In development or when not configured, log and return error
      console.warn(
        "GOOGLE_APPS_SCRIPT_URL is not configured. Submission received:",
        {
          parentName,
          contactNumber,
          childName,
          classApplying,
        }
      );
      return NextResponse.json(
        {
          error:
            "Admission submission service is not fully configured. Please contact the school directly.",
        },
        { status: 503 }
      );
    }

    // Submit to Google Apps Script
    // Required fields mapping to Google Sheets columns:
    // Enquiry ID, Submission Date, Parent Name, Contact Number, Email, Child Name,
    // Class Applied, Academic Session, Additional Message, Enquiry Status
    const enquiryId = `APEX-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()}`;

    const submissionDate = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });

    const payload = {
      enquiryId,
      submissionDate,
      parentName,
      contactNumber,
      email: email || "",
      childName,
      classApplied: classApplying,
      academicSession: academicSession || "2027-2028",
      additionalMessage: additionalMessage || "",
      enquiryStatus: "On Hold", // Default status as per requirement
    };

    const response = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Apps Script responded with ${response.status}`);
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully",
      enquiryId,
    });
  } catch (error) {
    console.error("Admission submission error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
