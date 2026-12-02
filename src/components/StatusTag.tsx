interface StatusTagProps {
  label: string;
  tone?: 'neutral' | 'accent' | 'warning';
}

export function StatusTag({ label, tone = 'neutral' }: StatusTagProps) {
  const toneClass =
    tone === 'accent'
      ? 'status-tag--accent'
      : tone === 'warning'
        ? 'status-tag--warning'
        : '';

  return <span className={`status-tag ${toneClass}`}>{label}</span>;
}
