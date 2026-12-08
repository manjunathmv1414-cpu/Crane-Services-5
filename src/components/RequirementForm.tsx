import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { SERVICES } from '../data/siteData';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Other Requirements',
];

interface FormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  materialDescription: string;
  expectedDate: string;
  additionalInfo: string;
}

interface RequirementFormProps {
  defaultService?: string;
  ctaLabel?: string;
  compact?: boolean;
}

export function RequirementForm({
  defaultService = '',
  ctaLabel = 'Submit Lifting Requirement',
  compact = false,
}: RequirementFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    company: '',
    phone: '',
    email: '',
    location: '',
    service: defaultService || SERVICE_OPTIONS[0],
    materialDescription: '',
    expectedDate: '',
    additionalInfo: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      setValues((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.phone.trim() || values.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.location.trim()) next.location = 'Please indicate the project location.';
    if (!values.materialDescription.trim()) {
      next.materialDescription = 'Please briefly describe the equipment or material to be lifted.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `KL-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(refId);
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-[#F2EDE5] border border-[#B69E6E] p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-[#755179] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-4">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.14em] text-[#7C6E4C] mb-1">
                REQUIREMENT LOGGED · REF {submittedRef}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#27211C]">
                Your lifting brief has been received.
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[#4A412D] leading-relaxed">
              Thank you, <span className="font-semibold text-[#27211C]">{values.name}</span>. Our project coordination team will review your requirement for{' '}
              <span className="font-semibold text-[#27211C]">{values.service}</span> at{' '}
              <span className="font-semibold text-[#27211C]">{values.location}</span> and follow up via phone or email.
            </p>
            <div className="border-t border-[#D4C09C] pt-4 grid sm:grid-cols-2 gap-3 text-xs text-[#4A412D]">
              <div>
                <span className="block font-mono-tech text-[11px] text-[#7C6E4C]">CONTACT</span>
                <span>{values.phone} · {values.email}</span>
              </div>
              {values.expectedDate && (
                <div>
                  <span className="block font-mono-tech text-[11px] text-[#7C6E4C]">EXPECTED DATE</span>
                  <span>{values.expectedDate}</span>
                </div>
              )}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setValues({
                    name: '',
                    company: '',
                    phone: '',
                    email: '',
                    location: '',
                    service: defaultService || SERVICE_OPTIONS[0],
                    materialDescription: '',
                    expectedDate: '',
                    additionalInfo: '',
                  });
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#755179] hover:text-[#462D4A] underline underline-offset-4 transition-colors"
              >
                Submit another lifting requirement
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full bg-[#F2EDE5] border border-[#D4C09C] px-4 py-3 text-sm text-[#27211C] placeholder:text-[#7C6E4C]/70 focus:outline-none focus:border-[#B69E6E] focus:ring-1 focus:ring-[#B69E6E] transition-colors';

  const labelBase = 'block text-xs font-semibold tracking-wide text-[#4A412D] mb-1.5';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="req-name" className={labelBase}>
            Name <span className="text-[#755179]">*</span>
          </label>
          <input
            id="req-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your full name"
            className={`${inputBase} ${errors.name ? 'border-[#755179]' : ''}`}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5E3F62]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="req-company" className={labelBase}>
            Company Name
          </label>
          <input
            id="req-company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="Contractor, developer, or facility"
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="req-phone" className={labelBase}>
            Phone Number <span className="text-[#755179]">*</span>
          </label>
          <input
            id="req-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (000) 000-0000"
            className={`${inputBase} ${errors.phone ? 'border-[#755179]' : ''}`}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5E3F62]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="req-email" className={labelBase}>
            Email Address <span className="text-[#755179]">*</span>
          </label>
          <input
            id="req-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="name@company.com"
            className={`${inputBase} ${errors.email ? 'border-[#755179]' : ''}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5E3F62]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="req-location" className={labelBase}>
            Project Location <span className="text-[#755179]">*</span>
          </label>
          <input
            id="req-location"
            type="text"
            value={values.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="City, industrial zone, or site address"
            className={`${inputBase} ${errors.location ? 'border-[#755179]' : ''}`}
            aria-invalid={Boolean(errors.location)}
          />
          {errors.location && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5E3F62]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="req-date" className={labelBase}>
            Expected Project Date
          </label>
          <input
            id="req-date"
            type="date"
            value={values.expectedDate}
            onChange={(e) => handleChange('expectedDate', e.target.value)}
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label htmlFor="req-service" className={labelBase}>
          Required Service <span className="text-[#755179]">*</span>
        </label>
        <select
          id="req-service"
          value={values.service}
          onChange={(e) => handleChange('service', e.target.value)}
          className={inputBase}
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="req-material" className={labelBase}>
          Equipment or Material Description <span className="text-[#755179]">*</span>
        </label>
        <input
          id="req-material"
          type="text"
          value={values.materialDescription}
          onChange={(e) => handleChange('materialDescription', e.target.value)}
          placeholder="e.g., Steel roof trusses, CNC press, precast panels, approximate weight & dimensions"
          className={`${inputBase} ${errors.materialDescription ? 'border-[#755179]' : ''}`}
          aria-invalid={Boolean(errors.materialDescription)}
        />
        {errors.materialDescription && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5E3F62]">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {errors.materialDescription}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="req-notes" className={labelBase}>
          Additional Project Information
        </label>
        <textarea
          id="req-notes"
          rows={compact ? 3 : 4}
          value={values.additionalInfo}
          onChange={(e) => handleChange('additionalInfo', e.target.value)}
          placeholder="Site access notes, approximate reach or lift height, schedule constraints, or specific questions..."
          className={`${inputBase} resize-y`}
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-3 bg-[#755179] hover:bg-[#5E3F62] text-[#F2EDE5] px-7 py-3.5 text-sm font-semibold tracking-wide border border-[#B69E6E]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4 text-[#D4C09C]" aria-hidden="true" />
        </button>
        <p className="text-xs text-[#7C6E4C]">
          Direct project review · No automated estimates
        </p>
      </div>
    </form>
  );
}
