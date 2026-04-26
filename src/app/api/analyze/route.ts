import { NextResponse } from "next/server";
import { analyzeEstimate } from "@/lib/services/aiService";

/**
 * POST /api/analyze
 *
 * Accepts a file upload (image or PDF of a repair estimate)
 * and returns the AI analysis result.
 *
 * In production, this route would:
 * - Validate the incoming file (type, size, etc.)
 * - Upload it to a cloud storage bucket
 * - Invoke the AI pipeline (OCR -> parsing -> pricing analysis)
 * - Return the structured result
 *
 * For the MVP, we delegate to the mock aiService.
 */
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "application/pdf",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type" },
        { status: 415 }
      );
    }

    const result = await analyzeEstimate(file);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Analysis failed" },
      { status: 500 }
    );
  }
}
