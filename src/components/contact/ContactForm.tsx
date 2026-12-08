'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {useId, useState, type FormEvent} from 'react';
import {buttonClassName} from '@/components/ui/Button';
import {cn} from '@/lib/utils';

type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;
type Status = 'idle' | 'sending' | 'success';

const INTERESTS = ['viewing', 'sourcing', 'selling', 'other'] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Contact form — client validated, simulated submission (the brief
 * specifies no backend), with an animated success state.
 */
export function ContactForm() {
  const t = useTranslations('Contact.form');
  const id = useId();
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    interest: INTERESTS[0] as string,
    message: ''
  });

  const setField = (field: keyof typeof values, value: string) => {
    setValues((current) => ({...current, [field]: value}));
    if (errors[field as keyof FieldErrors]) {
      setErrors((current) => ({...current, [field]: undefined}));
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!values.name.trim()) next.name = t('required');
    if (!values.email.trim()) next.email = t('required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = t('invalidEmail');
    }
    if (!values.message.trim()) next.message = t('required');
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (status !== 'idle') return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(`${id}-${firstKey}`)?.focus();
      return;
    }

    setStatus('sending');
    // Simulated delivery — no backend in this project scope.
    window.setTimeout(() => setStatus('success'), 900);
  };

  const reset = () => {
    setValues({
      name: '',
      email: '',
      phone: '',
      interest: INTERESTS[0],
      message: ''
    });
    setErrors({});
    setStatus('idle');
  };

  const fieldClass = (hasError?: boolean) =>
    cn(
      'w-full border bg-graphite/60 px-4 py-3.5 text-sm text-ivory placeholder:text-ivory-faint',
      'focus:outline-none transition-colors duration-300',
      hasError ? 'border-red-400/70' : 'border-hairline focus:border-gold/60'
    );

  if (status === 'success') {
    return (
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5, ease: EASE}}
        role="status"
        className="flex min-h-[420px] flex-col items-start justify-center border border-gold/40 bg-graphite/40 p-8 md:p-12"
      >
        <span
          aria-hidden="true"
          className="flex h-14 w-14 items-center justify-center border border-gold text-gold"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            <path
              d="m5 12.5 4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h2 className="mt-7 font-display text-2xl font-semibold text-ivory md:text-3xl">
          {t('success.title')}
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-dim md:text-base">
          {t('success.description')}
        </p>
        <button
          type="button"
          onClick={reset}
          className={buttonClassName('outline', 'md', 'mt-8')}
        >
          {t('success.reset')}
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="contact-form-panel border border-hairline bg-graphite/30 p-6 md:p-10"
      data-reveal="up"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Name */}
        <div className="sm:col-span-1">
          <label
            htmlFor={`${id}-name`}
            className="mb-2 block text-[0.62rem] font-medium tracking-[0.2em] text-ivory-dim uppercase"
          >
            {t('name')}
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
            placeholder={t('namePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={fieldClass(Boolean(errors.name))}
          />
          {errors.name ? (
            <p id={`${id}-name-error`} role="alert" className="mt-2 text-xs text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        {/* Email */}
        <div className="sm:col-span-1">
          <label
            htmlFor={`${id}-email`}
            className="mb-2 block text-[0.62rem] font-medium tracking-[0.2em] text-ivory-dim uppercase"
          >
            {t('email')}
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            dir="ltr"
            value={values.email}
            onChange={(event) => setField('email', event.target.value)}
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={fieldClass(Boolean(errors.email))}
          />
          {errors.email ? (
            <p id={`${id}-email-error`} role="alert" className="mt-2 text-xs text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>

        {/* Phone */}
        <div className="sm:col-span-1">
          <label
            htmlFor={`${id}-phone`}
            className="mb-2 block text-[0.62rem] font-medium tracking-[0.2em] text-ivory-dim uppercase"
          >
            {t('phone')}
          </label>
          <input
            id={`${id}-phone`}
            type="tel"
            autoComplete="tel"
            dir="ltr"
            value={values.phone}
            onChange={(event) => setField('phone', event.target.value)}
            placeholder={t('phonePlaceholder')}
            className={fieldClass()}
          />
        </div>

        {/* Interest */}
        <div className="sm:col-span-1">
          <label
            htmlFor={`${id}-interest`}
            className="mb-2 block text-[0.62rem] font-medium tracking-[0.2em] text-ivory-dim uppercase"
          >
            {t('interest')}
          </label>
          <div className="relative">
            <select
              id={`${id}-interest`}
              value={values.interest}
              onChange={(event) => setField('interest', event.target.value)}
              className={cn(fieldClass(), 'appearance-none pe-10')}
            >
              {INTERESTS.map((interest) => (
                <option key={interest} value={interest} className="bg-graphite">
                  {t(`interestOptions.${interest}`)}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="pointer-events-none absolute top-1/2 end-4 h-3.5 w-3.5 -translate-y-1/2 text-gold"
            >
              <path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${id}-message`}
            className="mb-2 block text-[0.62rem] font-medium tracking-[0.2em] text-ivory-dim uppercase"
          >
            {t('message')}
          </label>
          <textarea
            id={`${id}-message`}
            rows={5}
            value={values.message}
            onChange={(event) => setField('message', event.target.value)}
            placeholder={t('messagePlaceholder')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${id}-message-error` : undefined}
            className={cn(fieldClass(Boolean(errors.message)), 'resize-none')}
          />
          {errors.message ? (
            <p id={`${id}-message-error`} role="alert" className="mt-2 text-xs text-red-400">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <motion.button
        type="submit"
        disabled={status === 'sending'}
        whileTap={{scale: 0.98}}
        transition={{duration: 0.15}}
        className={cn(
          buttonClassName('gold', 'lg', 'mt-8 w-full sm:w-auto'),
          status === 'sending' && 'pointer-events-none opacity-70'
        )}
      >
        {status === 'sending' ? t('sending') : t('submit')}
      </motion.button>
    </form>
  );
}
