import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import { CLUB_INFO, HERO_STATS } from '../data/club';
import { EVENTS } from '../data/events';
import { RESOURCE_TOPICS } from '../data/resources';
import { FACULTIES, LEADERSHIP_TEAM } from '../data/team';

interface HistoryEntry {
  cmd: string;
  out: string;
}

const ACTIVE_MEMBERS_STAT =
  HERO_STATS.find((stat) => stat.label === 'Members')?.value ?? '50+';

const INITIAL_HISTORY: HistoryEntry[] = [
  {
    cmd: 'status --node',
    out: `node: bcet.durgapur | est: ${CLUB_INFO.foundedYear} | active_members: ${ACTIVE_MEMBERS_STAT} | ctf_labs: online`,
  },
];

const QUICK_COMMANDS = ['help', 'events', 'team', 'ctf', 'join', 'clear'] as const;

export function InteractiveTerminal() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>(INITIAL_HISTORY);
  const joinTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (joinTimerRef.current !== null) {
        window.clearTimeout(joinTimerRef.current);
      }
    };
  }, []);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let out = '';
    if (cmd === 'help') {
      out =
        'commands: whoami | events | team | ctf | contact | join | clear\ntip: click any pill below or type a command.';
    } else if (cmd === 'whoami') {
      out = `${CLUB_INFO.name} — Student-led cybersecurity club at ${CLUB_INFO.college}, Durgapur.`;
    } else if (cmd === 'events') {
      const upcomingEvents = EVENTS.filter((ev) => ev.status === 'upcoming');
      const archivedEvents = EVENTS.filter((ev) => ev.status === 'past');
      const nextUpcoming = upcomingEvents[0];
      const latestArchived = archivedEvents[0];

      const upcomingLine = nextUpcoming
        ? `upcoming (${upcomingEvents.length}): ${nextUpcoming.title} (${nextUpcoming.dateLabel}, ${nextUpcoming.seats})`
        : 'upcoming (0): announcements pending';
      const archivedLine = latestArchived
        ? `latest archived: ${latestArchived.title} (${latestArchived.dateLabel}) · ${archivedEvents.length} archived events`
        : `${archivedEvents.length} archived events`;
      out = `${upcomingLine}\n${archivedLine}`;
    } else if (cmd === 'team') {
      const sco = LEADERSHIP_TEAM.filter((m) => m.badge === 'SCO')
        .map((m) => m.name)
        .join(', ');
      const jsco = LEADERSHIP_TEAM.filter((m) => m.badge === 'J-SCO')
        .map((m) => m.name)
        .join(', ');
      const faculty = FACULTIES.map((f) => {
        const cleanRole = f.role?.replace(/\s*\(CyberCell\)\s*/i, '').trim();
        return cleanRole ? `${f.name} (${cleanRole})` : f.name;
      }).join(', ');
      out = `SCO: ${sco} | J-SCO: ${jsco}\nFaculty: ${faculty}`;
    } else if (cmd === 'ctf') {
      const labs = RESOURCE_TOPICS.tools.items.map((item) => item.title).join(', ');
      out = `practice labs: ${labs}\nfocus: Web Security · SQLi · Forensics · Open Source · Secure Dev`;
    } else if (cmd === 'contact') {
      out = `email: ${CLUB_INFO.email} | tel: ${CLUB_INFO.phone}\nlab: ${CLUB_INFO.shortAddress}`;
    } else if (cmd === 'join') {
      out = 'opening membership & contact intake at /contact...';
      setHistory((prev) => [...prev.slice(-4), { cmd: raw.trim(), out }]);
      if (joinTimerRef.current !== null) {
        window.clearTimeout(joinTimerRef.current);
      }
      joinTimerRef.current = window.setTimeout(() => navigate('/contact'), 350);
      return;
    } else {
      out = `command not found: "${raw.trim()}" — run "help" to list supported commands.`;
    }

    setHistory((prev) => [...prev.slice(-4), { cmd: raw.trim(), out }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <aside className="terminal-shell" aria-label="Interactive CyberCell BCET Console">
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span style={{ background: '#e08a6d' }} />
          <span style={{ background: '#e6c86e' }} />
          <span style={{ background: '#7cffb2' }} />
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Terminal size={13} aria-hidden="true" />
          cybersecurity.py :: shell
        </span>
      </div>

      <pre className="terminal-code-preview">
        <code>
          <span className="tk-kw">import</span> security{'\n'}
          <span className="tk-kw">from</span> cybercell <span className="tk-kw">import</span>{' '}
          innovation{'\n'}
          <span className="tk-kw">def</span> <span className="tk-fn">secure_future</span>():
          {'\n'}
          {'    '}
          <span className="tk-kw">return</span>{' '}
          <span className="tk-str">&quot;Building tomorrow&apos;s defenders&quot;</span>
        </code>
      </pre>

      <div className="terminal-output" aria-live="polite">
        {history.length === 0 ? (
          <div className="tk-cm"># terminal cleared — type &quot;help&quot; to begin</div>
        ) : (
          history.map((item, idx) => (
            <div key={`${item.cmd}-${idx}`}>
              <div className="terminal-entry-cmd">cybercell@bcet:~$ {item.cmd}</div>
              <div className="terminal-entry-res">{item.out}</div>
            </div>
          ))
        )}
      </div>

      <div className="terminal-quick-cmds" aria-label="Quick terminal commands">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="terminal-chip"
            onClick={() => runCommand(cmd)}
          >
            {cmd}
          </button>
        ))}
      </div>

      <form className="terminal-input-row" onSubmit={handleSubmit}>
        <label htmlFor="hero-cli-input" className="visually-hidden">
          CyberCell terminal command
        </label>
        <span style={{ color: '#7cffb2' }} aria-hidden="true">
          &gt;
        </span>
        <input
          id="hero-cli-input"
          className="terminal-input"
          type="text"
          maxLength={80}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='type "help" or "events"...'
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
        />
      </form>
    </aside>
  );
}
