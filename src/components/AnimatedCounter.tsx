interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export default function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  className = "",
}: AnimatedCounterProps) {
  return (
    <span className={className}>
      {prefix}
      {end.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
