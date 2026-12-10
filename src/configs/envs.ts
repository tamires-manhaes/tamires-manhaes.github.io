export const envs = {
  supabase: {
    supabaseURL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
};

// Server-only secrets (read directly from process.env where used):
// - RESEND_API_KEY: Resend API key (contact form, src/app/api/contact)
// - CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL (optional overrides)
export const contactEnvs = {
  to: process.env.CONTACT_TO_EMAIL || 'tamiresmanhaes4@gmail.com',
  from:
    process.env.CONTACT_FROM_EMAIL || 'Contact form <onboarding@resend.dev>',
};
