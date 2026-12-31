import { getAuthHeaders } from './authService';

const SUPABASE_URL = 'https://uiwnrkqmezgevqshkmej.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpd25ya3FtZXpnZXZxc2hrbWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NzEwMTQsImV4cCI6MjExNDA0NzAxNH0.TzSpzpX1FfrvgIAK0AU911rVQpUZ8-KSqsqZOF5QN2c';

const WEB3FORMS_ACCESS_KEY = '78fd20b6-315a-4b19-b2cc-6ef2b0c55b8a';

const supabaseHeaders: Record<string, string> = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  details: string;
}

export interface InquiryRecord {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  project_type: string | null;
  details: string;
  status: string;
}

export interface InquiryResponse {
  ok: boolean;
  message: string;
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  let savedToDb = false;
  let emailSent = false;

  // 1. Save inquiry to Supabase for the Admin Dashboard
  try {
    const dbRes = await fetch(`${SUPABASE_URL}/rest/v1/inquiries`, {
      method: 'POST',
      headers: { ...supabaseHeaders, Prefer: 'return=minimal' },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim() || null,
        company: payload.company.trim() || null,
        project_type: payload.projectType.trim() || null,
        details: payload.details.trim(),
        status: 'new',
      }),
    });
    savedToDb = dbRes.ok;
  } catch {
    savedToDb = false;
  }

  // 2. Send instant email notification via Web3Forms
  try {
    const mailRes = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Project Inquiry from ${payload.name} — ${payload.projectType}`,
        from_name: 'Master Creative Designer Website',
        name: payload.name,
        email: payload.email,
        phone: payload.phone.trim() || '—',
        company: payload.company || '—',
        project_type: payload.projectType,
        message: payload.details,
      }),
    });
    const mailData = (await mailRes.json().catch(() => null)) as { success?: boolean } | null;
    emailSent = Boolean(mailRes.ok && mailData?.success);
  } catch {
    emailSent = false;
  }

  if (savedToDb || emailSent) {
    return {
      ok: true,
      message:
        'Thank you! Your project inquiry has been received. Pratik will get back to you shortly.',
    };
  }

  return {
    ok: false,
    message:
      'Could not send your inquiry right now. Please reach out via WhatsApp or email directly.',
  };
}

export async function fetchInquiries(): Promise<InquiryRecord[]> {
  const authHeaders = await getAuthHeaders();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/inquiries?select=*&order=created_at.desc&limit=100`, {
    headers: authHeaders,
  });
  if (!res.ok) {
    throw new Error('Could not load project inquiries.');
  }
  return (await res.json()) as InquiryRecord[];
}

export async function deleteInquiry(id: string): Promise<void> {
  const authHeaders = await getAuthHeaders();
  await fetch(`${SUPABASE_URL}/rest/v1/inquiries?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders,
  });
}

export type InquiryStatus = 'new' | 'read' | 'replied';

export async function markInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  const authHeaders = await getAuthHeaders();
  await fetch(`${SUPABASE_URL}/rest/v1/inquiries?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { ...authHeaders, Prefer: 'return=minimal' },
    body: JSON.stringify({ status }),
  });
}

export async function markInquiryRead(id: string, status: InquiryStatus): Promise<void> {
  await markInquiryStatus(id, status);
}
