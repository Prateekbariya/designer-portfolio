export interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  projectType: string;
  details: string;
}

export interface InquiryResponse {
  ok: boolean;
  message: string;
}

/**
 * Backend-ready contact submission adapter.
 * Replace the simulated delay below with your Formspree, Resend, or custom API endpoint.
 */
export async function submitInquiry(_payload: InquiryPayload): Promise<InquiryResponse> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  return {
    ok: true,
    message:
      'Thank you! Your inquiry has been recorded locally in preview mode. Connect a backend endpoint in src/services/contactService.ts to receive live submissions.',
  };
}
