import {CONFIG} from '../data';
import {track} from './track';

export type CallTimeOption = 'Morning' | 'Afternoon' | 'Evening';

export type PreferredConfigOption =
  | '3 BHK'
  | '4 BHK'
  | '3 BHK Premium'
  | '3 BHK Luxe'
  | '3 BHK Grande'
  | '4 BHK Luxe'
  | '4 BHK Grande';

export interface LeadFormInput {
  name: string;
  phone: string;
  bhk: PreferredConfigOption;
  call_time: CallTimeOption;
  consent: boolean;
  sourceCta?: string;
}

export interface LeadPayload extends LeadFormInput {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  fbclid: string;
  page_url: string;
  referrer: string;
  device: 'mobile' | 'desktop';
  timestamp: string;
  event_id: string;
}

function getParam(params: URLSearchParams, key: string): string {
  return params.get(key)?.trim() ?? '';
}

function generateEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function buildLeadPayload(input: LeadFormInput): LeadPayload {
  const searchParams =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;

  return {
    name: input.name.trim(),
    phone: input.phone.replace(/\D/g, ''),
    bhk: input.bhk,
    call_time: input.call_time,
    consent: input.consent,
    sourceCta: input.sourceCta,
    utm_source: getParam(searchParams, 'utm_source'),
    utm_medium: getParam(searchParams, 'utm_medium'),
    utm_campaign: getParam(searchParams, 'utm_campaign'),
    utm_term: getParam(searchParams, 'utm_term'),
    utm_content: getParam(searchParams, 'utm_content'),
    gclid: getParam(searchParams, 'gclid'),
    fbclid: getParam(searchParams, 'fbclid'),
    page_url: typeof window !== 'undefined' ? window.location.href : '',
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    device: isMobile ? 'mobile' : 'desktop',
    timestamp: new Date().toISOString(),
    event_id: generateEventId(),
  };
}

export async function submitLead(input: LeadFormInput): Promise<{ok: boolean; payload: LeadPayload}> {
  const payload = buildLeadPayload(input);

  if (CONFIG.leadEndpoint) {
    const response = await fetch(CONFIG.leadEndpoint, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(`Lead submission failed with status ${response.status}`);
    }
  } else {
    console.info('[Godrej Epoque · KONU Lead Submission]', payload);
  }

  track('form_submit', {
    event_id: payload.event_id,
    bhk: payload.bhk,
    call_time: payload.call_time,
    source_cta: payload.sourceCta || 'direct_form',
  });

  return {ok: true, payload};
}
