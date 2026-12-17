import { useId, useRef, useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { CLUB_INFO } from '../data/club';
import { EVENTS } from '../data/events';
import { EMAIL_RE } from '../utils/validation';
import { CyberDialog } from './CyberDialog';

interface NewsletterDialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
}

export function NewsletterDialog({
  open,
  onClose,
  title = 'Subscribe to CyberCell Updates',
}: NewsletterDialogProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const upcomingEventTitle =
    EVENTS.find((ev) => ev.status === 'upcoming')?.title ?? 'CYBERVERSE';

  const handleClose = () => {
    setEmail('');
    setError(null);
    setSubmittedEmail(null);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) {
      setError('Please enter your email address.');
      inputRef.current?.focus();
      return;
    }
    if (!EMAIL_RE.test(cleaned)) {
      setError('Please enter a valid email address.');
      inputRef.current?.focus();
      return;
    }
    setError(null);
    setSubmittedEmail(cleaned);
  };

  return (
    <CyberDialog open={open} onClose={handleClose} title={title} eyebrow="// cybercell_newsletter">
      <p style={{ color: 'var(--text-2)' }}>
        Stay notified on {upcomingEventTitle} announcements, Web Dev &amp; Git/GitHub bootcamps, CTF
        sessions, and coordinator recruitment drives.
      </p>

      {submittedEmail ? (
        <div className="form-status-banner" role="status" aria-live="polite">
          <strong>Subscription prepared for {submittedEmail}</strong>
          <span style={{ color: 'var(--text-2)', fontSize: '0.92rem' }}>
            Send a quick confirmation mail to {CLUB_INFO.email} so coordinators add you to the
            semester mailing list.
          </span>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
            <a
              href={`mailto:${CLUB_INFO.email}?subject=${encodeURIComponent(
                'Newsletter Subscription',
              )}&body=${encodeURIComponent(
                `Please add ${submittedEmail} to CyberCell BCET event dispatches.`,
              )}`}
              className="btn btn-accent btn-sm"
            >
              <Mail size={14} aria-hidden="true" />
              <span>Confirm via Email</span>
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setSubmittedEmail(null);
                setError(null);
              }}
            >
              Edit Email
            </button>
          </div>
        </div>
      ) : (
        <form className="cyber-form" noValidate onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor={inputId} className="form-label">
              Email Address{' '}
              <span className="form-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${inputId}-err` : undefined}
              placeholder="you@example.com"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="form-input"
            />
            {error ? (
              <span id={`${inputId}-err`} className="form-error" role="alert">
                {error}
              </span>
            ) : null}
          </div>
          <button type="submit" className="btn btn-accent">
            Subscribe to Dispatches
          </button>
        </form>
      )}
    </CyberDialog>
  );
}
