export interface SearchableMember {
  name: string;
  role?: string;
  department: string;
}

/** Filters a member list case-insensitively across name, department, and optional role. */
export function filterMembersByQuery<T extends SearchableMember>(
  members: readonly T[],
  query: string,
): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...members];

  return members.filter(
    (member) =>
      member.name.toLowerCase().includes(normalized) ||
      member.department.toLowerCase().includes(normalized) ||
      (member.role?.toLowerCase().includes(normalized) ?? false),
  );
}
