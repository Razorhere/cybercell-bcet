import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import { EVENTS } from '../data/events';

interface HistoryEntry {
  cmd: string;
  out: string;
}

const INITIAL_HISTORY: HistoryEntry[] = [
  {
    cmd: 'status --node',
    out: 'node: bcet.durgapur | est: 2021 | active_members: 50+ | ctf_labs: online',
  },
];

const QUICK_COMMANDS = ['help', 'events', 'team', 'ctf', 'join', 'clear'] as const;

export function InteractiveTerminal() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>(INITIAL_HISTORY);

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
      out =
        'CyberCell BCET — Student-led cybersecurity club at Bengal College of Engineering & Technology, Durgapur.';
    } else if (cmd === 'events') {
      const next = EVENTS[0];
      out = `upcoming: ${next.title} (${next.dateLabel}, ${next.seats})\nlatest: ${EVENTS[1].title} (${EVENTS[1].dateLabel}) · ${EVENTS.length} archived events`;
    } else if (cmd === 'team') {
      out =
        'SCO: Samrat Samanta | J-SCO: Satyam Utsav, Khushi Singh\nFaculty: Mr. Sk Abdul Rahim (President), Dr. Santanu Modak (VP), Mr. Swarup Kr. Hazra Choudhury';
    } else if (cmd === 'ctf') {
      out =
        'practice labs: OverTheWire Bandit, picoCTF, TryHackMe, OWASP Top 10\nfocus: Web Security · SQLi · Forensics · Open Source · Secure Dev';
    } else if (cmd === 'contact') {
      out = 'email: cybercell.bcet@gmail.com | tel: +91 6297769455\nlab: Bidhannagar, Durgapur, WB 713212';
    } else if (cmd === 'join') {
      out = 'opening membership & contact intake at /contact...';
      setHistory((prev) => [...prev.slice(-4), { cmd: raw.trim(), out }]);
      window.setTimeout(() => navigate('/contact'), 350);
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
