import {useEffect, useRef, useState} from 'react';
import {CONFIG} from '../data';
import {
  type CallTimeOption,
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

const CALL_TIMES: CallTimeOption[] = ['Morning', 'Afternoon', 'Evening'];
const CONFIG_OPTIONS: PreferredConfigOption[] = [
  '3 BHK Premium',
  '3 BHK Luxe',
  '3 BHK Grande',
  '4 BHK Luxe',
  '4 BHK Grande',
];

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
  const [callTime, setCallTime] = useState<CallTimeOption>('Morning');
  const [consent, setConsent] = useState(false); // Explicitly unticked on load
  const [honeypot, setHoneypot] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const startedRef = useRef(false);

  useEffect(() => {
    setBhk(normalizePresetOption(presetBhk));
  }, [presetBhk, presetNonce]);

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
    setErrorMsg('');

    const leadInput: LeadFormInput = {
      name,
      phone,
      bhk,
      call_time: callTime,
      consent,
      sourceCta: sourceCta || `form_${variant}`,
    };

    // Silent reject if bot filled honeypot
    if (honeypot.trim().length > 0) {
      onSuccess?.(leadInput);
      return;
    }

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!consent) {
      setErrorMsg('Please tick the authorisation box before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      await submitLead(leadInput);
      onSuccess?.(leadInput);
    } catch {
      setErrorMsg('We could not send your request right now. Please call 9100505070.');
    } finally {
      setSubmitting(false);
    }
  }

  const isModal = variant === 'modal';
  const paddingClass = isModal ? 'p-3.5 sm:p-4' : 'p-6 sm:p-8';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-[#FAF6EE] border border-[#D4C7B2] border-t-4 border-t-[#B69156] ${paddingClass} rounded-none text-[#1B1814] flex flex-col ${
        isModal ? 'gap-2' : 'gap-3.5'
      }`}
    >
      {/* Top Partner Lockup: KONU logo + Marketing Partner on the LEFT */}
      <div
        className={`flex items-center justify-between gap-2 border-b border-[#E4DAC7] ${
          isModal ? 'pb-2 pr-8' : 'pb-3'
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
          <div className="flex flex-col leading-[1.05] text-[9px] uppercase tracking-[0.08em] text-[#5E564A]">
            <span>Marketing</span>
            <span>Partner</span>
          </div>
        </div>

        <span className="text-[10px] uppercase tracking-[0.14em] text-[#8F6825] font-medium shrink-0">
          Official Enquiry
        </span>
      </div>

      <h3 className={`font-display text-[#1B1814] ${isModal ? 'text-xl leading-tight' : 'text-2xl'}`}>
        Get Price &amp; Floor Plans
      </h3>

      {/* Hidden honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website_${variant}`}>Company Website</label>
        <input
          id={`website_${variant}`}
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor={`lead_name_${variant}`}
          className="text-[11px] uppercase tracking-[0.12em] text-[#5E564A] font-medium"
        >
          Full Name
        </label>
        <input
          ref={inputRef}
          id={`lead_name_${variant}`}
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          value={name}
          onFocus={handleFormStart}
          onChange={(e) => {
            handleFormStart();
            setName(e.target.value);
            if (errorMsg) setErrorMsg('');
          }}
          className={`w-full px-3 bg-white border border-[#CFC3AF] text-[#1B1814] placeholder:text-[#8E8373] text-sm focus:outline-none focus:border-[#0E0D0C] rounded-none ${
            isModal ? 'min-h-[38px]' : 'min-h-[44px]'
          }`}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor={`lead_phone_${variant}`}
          className="text-[11px] uppercase tracking-[0.12em] text-[#5E564A] font-medium"
        >
          Mobile Number
        </label>
        <div className="flex items-stretch">
          <span className="inline-flex items-center justify-center px-3 bg-[#F0E8D9] border border-r-0 border-[#CFC3AF] text-xs font-medium text-[#1B1814] tabular-nums select-none">
            +91
          </span>
          <input
            id={`lead_phone_${variant}`}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            required
            autoComplete="tel-national"
            placeholder="10-digit mobile number"
            value={phone}
            onFocus={handleFormStart}
            onChange={(e) => handlePhoneChange(e.target.value)}
            className={`w-full px-3 bg-white border border-[#CFC3AF] text-[#1B1814] placeholder:text-[#8E8373] text-sm tabular-nums focus:outline-none focus:border-[#0E0D0C] rounded-none ${
              isModal ? 'min-h-[38px]' : 'min-h-[44px]'
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="flex flex-col gap-1">
          <label
            htmlFor={`lead_config_${variant}`}
            className="text-[11px] uppercase tracking-[0.12em] text-[#5E564A] font-medium"
          >
            Configuration
          </label>
          <select
            id={`lead_config_${variant}`}
            value={bhk}
            onFocus={handleFormStart}
            onChange={(e) => {
              handleFormStart();
              setBhk(e.target.value as PreferredConfigOption);
            }}
            className={`w-full px-2.5 bg-white border border-[#CFC3AF] text-[#1B1814] text-xs sm:text-sm focus:outline-none focus:border-[#0E0D0C] rounded-none cursor-pointer ${
              isModal ? 'min-h-[38px]' : 'min-h-[42px]'
            }`}
          >
            {CONFIG_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-[0.12em] text-[#5E564A] font-medium">
            Call Time
          </span>
          <div className="grid grid-cols-3 gap-1" role="group" aria-label="Preferred Call Time">
            {CALL_TIMES.map((slot) => {
              const active = callTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    handleFormStart();
                    setCallTime(slot);
                  }}
                  className={`px-1 text-[11px] border transition-colors rounded-none cursor-pointer ${
                    isModal ? 'min-h-[38px]' : 'min-h-[42px]'
                  } ${
                    active
                      ? 'bg-[#161310] border-[#161310] text-[#FAF6EE] font-medium'
                      : 'bg-white border-[#CFC3AF] text-[#1B1814] hover:border-[#161310]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <label className="flex items-start gap-2 text-[11px] leading-snug text-[#5E564A] cursor-pointer pt-0.5">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            handleFormStart();
            setConsent(e.target.checked);
            if (errorMsg) setErrorMsg('');
          }}
          className="mt-0.5 w-3.5 h-3.5 shrink-0 accent-[#0E0D0C] rounded-none cursor-pointer"
        />
        <span>
          I authorise {CONFIG.marketingPartner} and its representatives to contact me via phone,
          SMS, WhatsApp, or email regarding {CONFIG.projectName}.
        </span>
      </label>

      {errorMsg && (
        <p role="alert" className="text-xs text-[#8C1D18] bg-[#FCEAE8] px-2.5 py-1.5 border-l-2 border-[#8C1D18]">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        data-cta={`form_submit_${variant}`}
        className={`w-full px-5 bg-[#161310] text-[#FAF6EE] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#2B2219] disabled:opacity-60 transition-colors rounded-none cursor-pointer ${
          isModal ? 'min-h-[42px]' : 'min-h-[46px]'
        }`}
      >
        {submitting ? 'Sending...' : 'Request Price & Plans'}
      </button>
    </form>
  );
}
