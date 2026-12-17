import type { SearchableMember } from '../utils/members';

interface MemberTileProps {
  member: SearchableMember;
  showRole?: boolean;
}

export function MemberTile({ member, showRole = false }: MemberTileProps) {
  return (
    <div className="member-tile">
      {showRole && member.role ? (
        <div>
          <div className="member-tile-name">{member.name}</div>
          <div className="member-tile-role">{member.role}</div>
        </div>
      ) : (
        <div className="member-tile-name">{member.name}</div>
      )}
      <span className="member-tile-dept">{member.department}</span>
    </div>
  );
}
