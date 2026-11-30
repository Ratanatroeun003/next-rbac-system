export function DateDisplay({
  value,
  withTime = false,
}: {
  value: string | Date | null | undefined;
  withTime?: boolean;
}) {
  if (!value) return <span className="text-muted-foreground">—</span>;
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime()))
    return <span className="text-muted-foreground">—</span>;

  return (
    <time dateTime={date.toISOString()}>
      {date.toLocaleDateString('km-KH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'Asia/Phnom_Penh',
        ...(withTime && { hour: '2-digit', minute: '2-digit' }),
      })}
    </time>
  );
}
