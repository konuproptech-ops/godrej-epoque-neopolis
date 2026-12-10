import {ArrowRight, Building2, ChevronDown, User} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {CONFIG} from '../data';
import {
  type LeadFormInput,
  type PreferredConfigOption,
  submitLead,
} from '../lib/submitLead';
import {track} from '../lib/track';

interface LeadEnquiryFormProps {
  variant: 'hero' | 'section' | 'modal';
  presetBhk: PreferredConfigOption;
  presetNonce?: number;
  sourceCta?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onSuccess?: (lead: LeadFormInput) => void;
}

const CONFIG_OPTIONS: PreferredConfigOption[] = [
  '3 BHK Premium',
  '3 BHK Luxe',
  '3 BHK Grande',
  '4 BHK Luxe',
  '4 BHK Grande',
];

// Exact Zoho CRM LEADCF161 picklist values
const ZOHO_CONFIG_MAP: Record<PreferredConfigOption, string> = {
  '3 BHK': '3BHK Premium',
  '4 BHK': '4BHK Grande',
  '3 BHK Premium': '3BHK Premium',
  '3 BHK Luxe': '3BHK luxe',
  '3 BHK Grande': '3BHK Grande',
  '4 BHK Luxe': '4BHK Luxe',
  '4 BHK Grande': '4BHK Grande',
};

const ZOHO_FORM_ACTION = 'https://crm.zoho.in/crm/WebToLeadForm';
const ZOHO_RETURN_URL = 'https://godrej-epoque-neopolis-jet.vercel.app/thank-you';

function normalizePresetOption(preset: PreferredConfigOption): PreferredConfigOption {
  if (preset === '4 BHK') return '4 BHK Grande';
  if (preset === '3 BHK') return '3 BHK Premium';
  return preset;
}

export function LeadEnquiryForm({
  variant,
  presetBhk,
  presetNonce = 0,
  sourceCta,
  inputRef,
  onSuccess,
}: LeadEnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bhk, setBhk] = useState<PreferredConfigOption>(() => normalizePresetOption(presetBhk));
  const [consent, setConsent] = useState(false); // Explicitly unticked on load
  const [honeypot, setHoneypot] = useState('');
  const [zcGad, setZcGad] = useState('');
  const [isSmartUrl, setIsSmartUrl] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const startedRef = useRef(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    setBhk(normalizePresetOption(presetBhk));
  }, [presetBhk, presetNonce]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const gclid = params.get('gclid')?.trim() ?? '';
    if (gclid) setZcGad(gclid);
    if (params.get('service') === 'smarturl') setIsSmartUrl(true);
  }, []);

  function handleFormStart() {
    if (!startedRef.current) {
      startedRef.current = true;
      track('form_start', {form_variant: variant});
    }
  }

  function handlePhoneChange(raw: string) {
    handleFormStart();
    const digits = raw.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
    if (errorMsg) setErrorMsg('');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    const leadInput: LeadFormInput = {
      name,
      phone,
      bhk,
      consent,
      sourceCta: sourceCta || `form_${variant}`,
      formVariant: variant,
    };

    // Silent reject if bot filled honeypot
    if (honeypot.trim().length > 0) {
      onSuccess?.(leadInput);
      return;
    }

    if (name.trim().length < 2) {
      track('form_validation_error', {
        form_variant: variant,
        source_cta: leadInput.sourceCta,
        error_reason: 'invalid_name',
      });
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      track('form_validation_error', {
        form_variant: variant,
        source_cta: leadInput.sourceCta,
        error_reason: 'invalid_phone',
      });
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!consent) {
      track('form_validation_error', {
        form_variant: variant,
        source_cta: leadInput.sourceCta,
        error_reason: 'missing_consent',
      });
      setErrorMsg('Please tick the authorisation box before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      // Dispatch real Zoho CRM WebToLeadForm POST into persistent hidden iframe
      if (formRef.current) {
        formRef.current.submit();
        await new Promise((resolve) => window.setTimeout(resolve, 350));
      }

      await submitLead(leadInput);
      onSuccess?.(leadInput);
    } catch {
      setErrorMsg('We could not send your request right now. Please call 9100505070.');
    } finally {
      setSubmitting(false);
    }
  }

  const isModal = variant === 'modal';
  const isPrimarySectionForm = variant === 'section';

  return (
    <form
      ref={formRef}
      id={isPrimarySectionForm ? 'webform1320106000003487014' : `webform1320106000003487014_${variant}`}
      name={isPrimarySectionForm ? 'WebToLeads1320106000003487014' : undefined}
      action={ZOHO_FORM_ACTION}
      method="POST"
      acceptCharset="UTF-8"
      target="zoho_crm_sink"
      onSubmit={handleSubmit}
      noValidate
      className="relative bg-[#FBF7EE] border border-[#CBB898] rounded-none text-[#1A1511] flex flex-col shadow-xl overflow-hidden"
    >
      {/* Zoho CRM Required Hidden Tokens (Do not remove) */}
      <input
        type="hidden"
        name="xnQsjsdp"
        value="9f5fd3d77e8e9930a627e8452a16fb9720e81c5abd8ffbf4960a29eb35f4ecfb"
      />
      <input
        type="hidden"
        name="zc_gad"
        id={isPrimarySectionForm ? 'zc_gad' : undefined}
        value={zcGad}
      />
      <input
        type="hidden"
        name="xmIwtLD"
        value="895c99739845e42d401ea71a4cbfcaa68fb035934a13a220c0e7929dde5472a92fd07a2db1b7c4ca2e9ec87d2c6cb4ba"
      />
      <input type="hidden" name="actionType" value="TGVhZHM=" />
      <input type="hidden" name="returnURL" value={ZOHO_RETURN_URL} />
      <input type="hidden" name="LEADCF161" value={ZOHO_CONFIG_MAP[bhk]} />
      {isSmartUrl && <input type="hidden" name="service" value="smarturl" />}

      {/* Zoho CRM Honeypot Field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`aG9uZXlwb3Q_${variant}`}>Leave blank</label>
        <input
          id={`aG9uZXlwb3Q_${variant}`}
          type="text"
          name="aG9uZXlwb3Q"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Top Dark Architectural Header Band: KONU Marketing Partner on left */}
      <div
        className={`bg-[#14110E] text-[#F2EBD9] border-b border-[#B69156]/45 flex items-center justify-between gap-3 ${
          isModal ? 'px-4 py-2.5 pr-12' : 'px-6 sm:px-8 py-3.5'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={CONFIG.brandLogos.konu}
            alt="KONU Proptech"
            width={22}
            height={22}
            className="h-5 w-5 sm:h-6 sm:w-6 object-contain shrink-0"
          />
          <div className="flex flex-col leading-[1.08] text-[9px] uppercase tracking-[0.1em] text-[#D7CCB8]">
            <span>Marketing</span>
            <span>Partner</span>
          </div>
        </div>

        <span className="text-[10px] uppercase tracking-[0.16em] text-[#D7CCB8] shrink-0">
          {isModal ? 'Godrej Epoque' : 'Neopolis · Kokapet'}
        </span>
      </div>

      {/* Main Form Body with Subtle Art Deco Corner Hairlines */}
      <div
        className={`relative flex flex-col ${
          isModal ? 'p-4 sm:p-5 gap-2.5' : 'p-6 sm:p-8 gap-4'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#B69156]/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#B69156]/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#B69156]/60"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#B69156]/60"
        />

        <div className={isModal ? 'pb-0.5' : 'pb-1 border-b border-[#E5D9C3]'}>
          <h3
            className={`font-display text-[#14110E] leading-tight ${
              isModal ? 'text-[22px]' : 'text-2xl sm:text-[28px]'
            }`}
          >
            Get Price &amp; Floor Plans
          </h3>
          {!isModal && (
            <p className="mt-1 text-xs text-[#5C5143]">
              Receive complete cost sheet breakups and verified RERA floor plans.
            </p>
          )}
        </div>

        {/* Full Name (Mapped to Zoho CRM "Last Name") */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor={`lead_name_${variant}`}
            className="text-[11px] uppercase tracking-[0.12em] text-[#4E4335] font-medium"
          >
            Full Name
          </label>
          <div className="flex items-center bg-white border border-[#D4C5AE] focus-within:border-[#8F6825] focus-within:ring-1 focus-within:ring-[#B69156]/35 transition-colors shadow-[inset_0_1px_2px_rgba(20,17,14,0.04)]">
            <span className="pl-3 pr-2 text-[#8F6825] shrink-0" aria-hidden="true">
              <User className="w-3.5 h-3.5" />
            </span>
            <input
              ref={inputRef}
              id={`lead_name_${variant}`}
              name="Last Name"
              type="text"
              maxLength={80}
              required
              autoComplete="name"
              placeholder="Enter your full name"
              value={name}
              onFocus={handleFormStart}
              onChange={(e) => {
                handleFormStart();
                setName(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              className={`w-full pr-3 bg-transparent text-[#14110E] placeholder:text-[#8E8373] text-sm focus:outline-none rounded-none ${
                isModal ? 'min-h-[38px]' : 'min-h-[44px]'
              }`}
            />
          </div>
        </div>

        {/* Mobile Number (Mapped to Zoho CRM "Phone") */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor={`lead_phone_${variant}`}
            className="text-[11px] uppercase tracking-[0.12em] text-[#4E4335] font-medium"
          >
            Mobile Number
          </label>
          <div className="flex items-stretch bg-white border border-[#D4C5AE] focus-within:border-[#8F6825] focus-within:ring-1 focus-within:ring-[#B69156]/35 transition-colors shadow-[inset_0_1px_2px_rgba(20,17,14,0.04)]">
            <span className="inline-flex items-center justify-center px-3 bg-[#EFE6D6] border-r border-[#D4C5AE] text-xs font-medium text-[#3B2E20] tabular-nums select-none shrink-0">
              +91
            </span>
            <input
              id={`lead_phone_${variant}`}
              name="Phone"
              type="tel"
              inputMode="numeric"
              maxLength={30}
              required
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              value={phone}
              onFocus={handleFormStart}
              onChange={(e) => handlePhoneChange(e.target.value)}
              className={`w-full px-3 bg-transparent text-[#14110E] placeholder:text-[#8E8373] text-sm tabular-nums focus:outline-none rounded-none ${
                isModal ? 'min-h-[38px]' : 'min-h-[44px]'
              }`}
            />
          </div>
        </div>

        {/* Configuration (Synced to hidden LEADCF161 with exact Zoho picklist keys) */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor={`lead_config_${variant}`}
            className="text-[11px] uppercase tracking-[0.12em] text-[#4E4335] font-medium"
          >
            Configuration
          </label>
          <div className="relative flex items-center bg-white border border-[#D4C5AE] focus-within:border-[#8F6825] focus-within:ring-1 focus-within:ring-[#B69156]/35 transition-colors shadow-[inset_0_1px_2px_rgba(20,17,14,0.04)]">
            <span className="pl-3 pr-2 text-[#8F6825] shrink-0" aria-hidden="true">
              <Building2 className="w-3.5 h-3.5" />
            </span>
            <select
              id={`lead_config_${variant}`}
              value={bhk}
              onFocus={handleFormStart}
              onChange={(e) => {
                handleFormStart();
                const nextBhk = e.target.value as PreferredConfigOption;
                setBhk(nextBhk);
                track('form_config_select', {
                  form_variant: variant,
                  selected_bhk: nextBhk,
                  zoho_value: ZOHO_CONFIG_MAP[nextBhk],
                });
              }}
              className={`w-full pr-8 bg-transparent text-[#14110E] text-sm focus:outline-none rounded-none appearance-none cursor-pointer ${
                isModal ? 'min-h-[38px]' : 'min-h-[44px]'
              }`}
            >
              {CONFIG_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#5C5143] pointer-events-none absolute right-3"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Consent Checkbox */}
        <label className="flex items-start gap-2 text-[11px] leading-snug text-[#5C5143] cursor-pointer pt-0.5">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              handleFormStart();
              setConsent(e.target.checked);
              if (errorMsg) setErrorMsg('');
            }}
            className="mt-0.5 w-3.5 h-3.5 shrink-0 accent-[#161310] rounded-none cursor-pointer"
          />
          <span>
            I authorise {CONFIG.marketingPartner} and its representatives to contact me via phone,
            SMS, WhatsApp, or email regarding {CONFIG.projectName}.
          </span>
        </label>

        {errorMsg && (
          <p
            role="alert"
            className="text-xs text-[#8C1D18] bg-[#FCEAE8] px-3 py-2 border border-[#8C1D18]/35"
          >
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          data-cta={`form_submit_${variant}`}
          className={`w-full px-5 bg-[#161310] text-[#EFE2C8] border border-[#B69156]/60 inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#241C15] hover:border-[#EFE2C8]/70 disabled:opacity-60 transition-colors rounded-none cursor-pointer ${
            isModal ? 'min-h-[42px] mt-0.5' : 'min-h-[48px] mt-1'
          }`}
        >
          <span>{submitting ? 'Sending...' : 'Request Price & Plans'}</span>
          {!submitting && <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
