import { AnalysisResult } from "@/lib/types";

/**
 * Mock AI Analysis Service
 *
 * In production, this module would:
 * 1. Upload the image/PDF to cloud storage
 * 2. Send it to an OCR engine (Google Vision / AWS Textract)
 * 3. Parse the extracted text into structured line items
 * 4. Cross-reference each item against a real-time pricing database
 * 5. Flag anomalies using statistical deviation models
 *
 * For the hackathon MVP, we simulate the full pipeline with
 * realistic delays and hardcoded response data.
 */

const MOCK_ANALYSIS: AnalysisResult = {
  totalBilled: 850.0,
  fairMarketValue: 480.0,
  overchargeAmount: 370.0,
  items: [
    {
      id: "item-1",
      name: "Alternator Replacement",
      billedPrice: 450.0,
      fairPrice: 180.0,
      verdict: "overpriced",
      verdictLabel: "Severe Markup",
      note: "Market average for this part + labor is $160-$200 in your region.",
    },
    {
      id: "item-2",
      name: "Air Filter",
      billedPrice: 30.0,
      fairPrice: 30.0,
      verdict: "fair",
      verdictLabel: "Fair Price",
    },
    {
      id: "item-3",
      name: "Blinker Fluid",
      billedPrice: 50.0,
      fairPrice: 0.0,
      verdict: "fraud",
      verdictLabel: "Fraud Detected",
      note: "This is not a valid automotive part. This item does not exist.",
    },
  ],
  disputeScript: `Dear repair shop,

Thank you for providing the repair estimate. After reviewing the charges against current market data, I have identified the following concerns:

1. Alternator Replacement - The billed amount of $450.00 exceeds the local market average of $180.00 by $270.00. Regional labor rates and OEM part pricing do not support this charge.

2. Blinker Fluid ($50.00) - This is not a recognized automotive fluid or component. No such product exists in any manufacturer's parts catalog. This charge appears to be fraudulent.

Based on verified market data, the fair total for the services rendered is $480.00. I respectfully request a revised estimate reflecting accurate pricing before I authorize any work.

I am happy to discuss this further and can provide the market data sources upon request.

Best regards`,
  analyzedAt: new Date().toISOString(),
};

const PROCESSING_STAGES = [
  "Running OCR engine...",
  "Cross-referencing market rates...",
  "Identifying anomalies...",
] as const;

export type ProcessingStage = (typeof PROCESSING_STAGES)[number];

/**
 * Simulates the AI analysis pipeline.
 * Returns a promise that resolves with the mock analysis result
 * after a simulated processing delay.
 */
export async function analyzeEstimate(
  _file: File
): Promise<AnalysisResult> {
  // Simulate network + processing latency
  await new Promise((resolve) => setTimeout(resolve, 4500));
  return {
    ...MOCK_ANALYSIS,
    analyzedAt: new Date().toISOString(),
  };
}

/**
 * Returns the list of processing stage messages
 * for the UI to cycle through during analysis.
 */
export function getProcessingStages(): readonly ProcessingStage[] {
  return PROCESSING_STAGES;
}
