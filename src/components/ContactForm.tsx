import { useId, useRef, useState, type FormEvent } from 'react';
import { Send, Mail } from 'lucide-react';
import { ACADEMIC_YEARS } from '../data/contact';
import { CLUB_INFO } from '../data/club';
import { EMAIL_RE } from '../utils/validation';

interface ContactFormProps {
  variant: 'quick' | 'full';
}

interface FieldErrors {
  fullName?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm({ variant }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const uid = useId();

  const [fullName, setFullName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [year, setYear] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitFailed, setSubmitFailed] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    sender: string;
    mailtoHref: string;
  } | null>(null);

  const validateField = (field: keyof FieldErrors, val: string): string | undefined => {
    const trimmed = val.trim();
    if (field === 'fullName' && !trimmed) return 'Please enter your full name.';
    if (field === 'firstName' && !trimmed) return 'Please enter your first name.';
    if (field === 'lastName' && !trimmed) return 'Please enter your last name.';
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_RE.test(trimmed)) return 'Please enter a valid email address.';
    }
    if (field === 'subject' && !trimmed) return 'Please tell us what this inquiry is about.';
    if (field === 'message' && !trimmed) return 'Please enter your message.';
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors, val: string) => {
    const err = validateField(field, val);
    setErrors((prev) => {
      if (!err) {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      }
      return { ...prev, [field]: err };
    });
  };

  const clearError = (field: keyof FieldErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const clearSubmittedSummary = () => {
    if (submittedSummary) setSubmittedSummary(null);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    if (variant === 'quick') {
      const fnErr = validateField('fullName', fullName);
      if (fnErr) nextErrors.fullName = fnErr;
    } else {
      const fErr = validateField('firstName', firstName);
      const lErr = validateField('lastName', lastName);
      const sErr = validateField('subject', subject);
      const mErr = validateField('message', message);
      if (fErr) nextErrors.firstName = fErr;
      if (lErr) nextErrors.lastName = lErr;
      if (sErr) nextErrors.subject = sErr;
      if (mErr) nextErrors.message = mErr;
    }

    const emailErr = validateField('email', email);
    if (emailErr) nextErrors.email = emailErr;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitFailed(true);
      const firstKey = Object.keys(nextErrors)[0];
      const target = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`);
      target?.focus();
      return;
    }

    setSubmitFailed(false);
    const sender = variant === 'quick' ? fullName.trim() : `${firstName.trim()} ${lastName.trim()}`;
    const mailSubject =
      variant === 'quick' ? `[CyberCell Inquiry] ${sender}` : `[CyberCell] ${subject.trim()}`;
    const bodyLines = [
      `Name: ${sender}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      year ? `Academic Year: ${year}` : null,
      '',
      message.trim() || 'Interested in joining / connecting with CyberCell BCET.',
    ].filter((l): l is string => l !== null);

    const mailtoHref = `mailto:${CLUB_INFO.email}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    setSubmittedSummary({ sender, mailtoHref });
  };

  return (
    <form
      ref={formRef}
      id={variant === 'full' ? 'contactForm' : undefined}
      className="cyber-form"
      noValidate
      onSubmit={handleSubmit}
      aria-label={variant === 'full' ? 'Contact and membership form' : 'Quick contact form'}
    >
      {submitFailed && errorCount > 0 ? (
        <div className="form-error-summary" role="alert">
          <strong>
            Please check the {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} below.
          </strong>
        </div>
      ) : null}

      {submittedSummary ? (
        <div className="form-status-banner" role="status" aria-live="polite">
          <strong>Message prepared for {submittedSummary.sender}</strong>
          <p style={{ color: 'var(--text-2)', fontSize: '0.92rem' }}>
            Since CyberCell BCET runs as a static web app, click below to dispatch your pre-filled
            message directly via your email client to {CLUB_INFO.email}.
          </p>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
            <a href={submittedSummary.mailtoHref} className="btn btn-accent btn-sm">
              <Mail size={14} aria-hidden="true" />
              <span>Open Email Dispatch</span>
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setSubmittedSummary(null)}
            >
              Edit Details
            </button>
          </div>
        </div>
      ) : null}

      {variant === 'quick' ? (
        <div className="form-field">
          <label htmlFor={`${uid}-fullName`} className="form-label">
            Full Name{' '}
            <span className="form-required" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`${uid}-fullName`}
            data-field="fullName"
            name="fullName"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearError('fullName');
              clearSubmittedSummary();
            }}
            onBlur={(e) => handleBlur('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${uid}-fullName-err` : undefined}
            className="form-input"
            placeholder="Your full name"
          />
          {errors.fullName ? (
            <span id={`${uid}-fullName-err`} className="form-error">
              {errors.fullName}
            </span>
          ) : null}
        </div>
      ) : (
        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="firstName" className="form-label">
              First Name{' '}
              <span className="form-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="firstName"
              data-field="firstName"
              name="firstName"
              type="text"
              required
              maxLength={40}
              autoComplete="given-name"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                clearError('firstName');
                clearSubmittedSummary();
              }}
              onBlur={(e) => handleBlur('firstName', e.target.value)}
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? `${uid}-firstName-err` : undefined}
              className="form-input"
              placeholder="First name"
            />
            {errors.firstName ? (
              <span id={`${uid}-firstName-err`} className="form-error">
                {errors.firstName}
              </span>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="lastName" className="form-label">
              Last Name{' '}
              <span className="form-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="lastName"
              data-field="lastName"
              name="lastName"
              type="text"
              required
              maxLength={40}
              autoComplete="family-name"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                clearError('lastName');
                clearSubmittedSummary();
              }}
              onBlur={(e) => handleBlur('lastName', e.target.value)}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? `${uid}-lastName-err` : undefined}
              className="form-input"
              placeholder="Last name"
            />
            {errors.lastName ? (
              <span id={`${uid}-lastName-err`} className="form-error">
                {errors.lastName}
              </span>
            ) : null}
          </div>
        </div>
      )}

      <div className={variant === 'full' ? 'form-row-2' : undefined} style={{ display: 'grid', gap: '1rem' }}>
        <div className="form-field">
          <label htmlFor={variant === 'full' ? 'email' : `${uid}-email`} className="form-label">
            Email Address{' '}
            <span className="form-required" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={variant === 'full' ? 'email' : `${uid}-email`}
            data-field="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
              clearSubmittedSummary();
            }}
            onBlur={(e) => handleBlur('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className="form-input"
            placeholder="you@example.com"
          />
          {errors.email ? (
            <span id={`${uid}-email-err`} className="form-error">
              {errors.email}
            </span>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor={variant === 'full' ? 'phone' : `${uid}-phone`} className="form-label">
            Phone Number
          </label>
          <input
            id={variant === 'full' ? 'phone' : `${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={24}
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearSubmittedSummary();
            }}
            className="form-input"
            placeholder="+91 ..."
          />
        </div>
      </div>

      {variant === 'full' ? (
        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="year" className="form-label">
              Academic Year
            </label>
            <select
              id="year"
              name="year"
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                clearSubmittedSummary();
              }}
              className="form-select"
            >
              <option value="">Select your year</option>
              {ACADEMIC_YEARS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="subject" className="form-label">
              Subject{' '}
              <span className="form-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="subject"
              data-field="subject"
              name="subject"
              type="text"
              required
              maxLength={120}
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                clearError('subject');
                clearSubmittedSummary();
              }}
              onBlur={(e) => handleBlur('subject', e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? `${uid}-subject-err` : undefined}
              className="form-input"
              placeholder="What is this regarding?"
            />
            {errors.subject ? (
              <span id={`${uid}-subject-err`} className="form-error">
                {errors.subject}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="form-field">
        <label htmlFor={variant === 'full' ? 'message' : `${uid}-message`} className="form-label">
          Message{' '}
          {variant === 'full' ? (
            <span className="form-required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        <textarea
          id={variant === 'full' ? 'message' : `${uid}-message`}
          data-field="message"
          name="message"
          required={variant === 'full'}
          maxLength={1000}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError('message');
            clearSubmittedSummary();
          }}
          onBlur={(e) => {
            if (variant === 'full') handleBlur('message', e.target.value);
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          className="form-textarea"
          placeholder={
            variant === 'full'
              ? 'Tell us about yourself, your interests, or any questions you have...'
              : 'Write your message or let us know how you would like to join...'
          }
        />
        {errors.message ? (
          <span id={`${uid}-message-err`} className="form-error">
            {errors.message}
          </span>
        ) : null}
      </div>

      <div>
        <button type="submit" className="btn btn-accent">
          <Send size={15} aria-hidden="true" />
          <span>Send Message</span>
        </button>
      </div>
    </form>
  );
}
