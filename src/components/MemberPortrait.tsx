import { useState } from 'react';
import type { MemberEntry } from '../data/team';

interface MemberPortraitProps {
  member: MemberEntry;
  priority?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function MemberPortrait({ member, priority = false }: MemberPortraitProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(member.image) && !imgFailed;

  return (
    <div className="portrait-circle">
      {showImage ? (
        <img
          src={member.image}
          alt={member.name}
          className="portrait-img"
          width={78}
          height={78}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          style={{
            objectPosition: member.imagePosition ?? '50% 25%',
            transform: member.imageScale ? `scale(${member.imageScale})` : undefined,
            transformOrigin: member.imagePosition ?? '50% 25%',
          }}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="portrait-initials" aria-hidden="true">
          {getInitials(member.name)}
        </span>
      )}
    </div>
  );
}
