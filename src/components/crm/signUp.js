import { currentVisit, metaIds } from '@/lib/visit';

const textOf = (form, name) => form.querySelector(`[data-wording="${name}"]`)?.textContent.trim();

// Every sentence of consent goes with the sign-up word for word: it is the
// record of what the person agreed to (CASL).
const wordings = (form) => ({
  consent_wording: textOf(form, 'consent'),
  sms_consent_wording: textOf(form, 'sms'),
});

const bodyOf = (form) => ({
  ...currentVisit(),
  ...metaIds(),
  ...Object.fromEntries(new FormData(form)),
  source_url: location.href,
  ...wordings(form),
});

// Posts a sign-up to the CRM (US-225): { ok, offerKey? } or { error: code }.
export async function postSignUp(endpoint, form) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bodyOf(form)),
  });

  return response.json();
}

// No CRM yet: the visitor's own email app carries the sign-up.
export function mailSignUp(email, subject, form) {
  const sent = new FormData(form);
  const lines = ['first_name', 'last_name', 'email', 'phone'].map((name) => sent.get(name)).filter(Boolean);

  location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
