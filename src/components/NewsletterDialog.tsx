import { useId, useState, type FormEvent } from 'react';
import { CLUB_INFO } from '../data/club';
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
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleClose = () => {
    setSubmittedEmail(null);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubmittedEmail(cleaned);
  };

  return (
    <CyberDialog open={open} onClose={handleClose} title={title} eyebrow="// cybercell_newsletter">
      <p style={{ color: 'var(--text-2)' }}>
        Stay notified on CYBERVERSE 2K27 announcements, Web Dev &amp; Git/GitHub bootcamps, CTF
        sessions, and coordinator recruitment drives.
      </p>

      {submittedEmail ? (
        <div className="form-status-banner" role="status" aria-live="polite">
          <strong>Subscription prepared for {submittedEmail}</strong>
          <span style={{ color: 'var(--text-2)', fontSize: '0.92rem' }}>
            Send a quick confirmation mail to{' '}
            <a
              href={`mailto:${CLUB_INFO.email}?subject=Newsletter%20Subscription&body=Please%20add%20${encodeURIComponent(
                submittedEmail,
              )}%20to%20CyberCell%20BCET%20event%20dispatches.`}
              style={{ textDecoration: 'underline', color: 'var(--cool)' }}
            >
              {CLUB_INFO.email}
            </a>{' '}
            so coordinators add you to the semester mailing list.
          </span>
        </div>
      ) : (
        <form className="cyber-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor={inputId} className="form-label">
              Email Address <span className="form-required">*</span>
            </label>
            <input
              id={inputId}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="form-input"
            />
          </div>
          <button type="submit" className="btn btn-accent">
            Subscribe to Dispatches
          </button>
        </form>
      )}
    </CyberDialog>
  );
}
