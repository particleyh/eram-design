export function AnimatedStat({ value, suffix }: { value: number, suffix?: string }) {
  return <span>{value}{suffix}</span>
}