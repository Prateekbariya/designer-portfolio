const SUPABASE_URL = 'https://uiwnrkqmezgevqshkmej.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpd25ya3FtZXpnZXZxc2hrbWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NzEwMTQsImV4cCI6MjExNDA0NzAxNH0.TzSpzpX1FfrvgIAK0AU911rVQpUZ8-KSqsqZOF5QN2c';

const NOTIFY_EMAIL = 'creativemstdesigner@gmail.com';

const supabaseHeaders: Record<string, string> = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

export interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  projectType: string;
  details: string;
}

export interface InquiryRecord {
  id: string;
  created_at: string;
  name: string;
  email: string;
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

  // 2. Send instant email notification via FormSubmit AJAX (FormData for maximum reliability)
  try {
    const formData = new FormData();
    formData.append(
      '_subject',
      `New Project Inquiry from ${payload.name} — ${payload.projectType}`
    );
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    formData.append('_replyto', payload.email);
    formData.append('Name', payload.name);
    formData.append('Email', payload.email);
    formData.append('Company', payload.company || '—');
    formData.append('Project Type', payload.projectType);
    formData.append('Project Details', payload.details);

    const mailRes = await fetch(`https://formsubmit.co/ajax/${NOTIFY_EMAIL}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });
    emailSent = mailRes.ok;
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
  const res = await fetch(`${SUPABASE_URL}/rest/v1/inquiries?select=*&order=created_at.desc&limit=100`, {
    headers: supabaseHeaders,
  });
  if (!res.ok) {
    throw new Error('Could not load project inquiries.');
  }
  return (await res.json()) as InquiryRecord[];
}

export async function deleteInquiry(id: string): Promise<void> {
  await fetch(`${SUPABASE_URL}/rest/v1/inquiries?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: supabaseHeaders,
  });
}

export async function markInquiryRead(id: string, status: 'new' | 'read'): Promise<void> {
  await fetch(`${SUPABASE_URL}/rest/v1/inquiries?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { ...supabaseHeaders, Prefer: 'return=minimal' },
    body: JSON.stringify({ status }),
  });
}
