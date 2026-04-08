import { useEffect, useState } from "react";

interface ConfidenceMeterProps {
  confidence: number; // 0–100
  label?: string;
}

export function ConfidenceMeter({
  confidence,
  label = "AI Analysis Confidence",
}: ConfidenceMeterProps) {
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    // Delay to allow mount animation
    const t = setTimeout(() => setFilled(confidence), 120);
    return () => clearTimeout(t);
  }, [confidence]);

  const colorClass =
    confidence >= 80
      ? "bg-accent"
      : confidence >= 55
        ? "bg-chart-3"
        : "bg-destructive/60";

  return (
    <div className="rounded-xl border border-accent/40 bg-accent/10 p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-lg font-bold text-accent-foreground">
          {confidence}%
        </span>
      </div>
      <div className="confidence-meter h-3">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${colorClass}`}
          style={{ width: `${filled}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-2">
        Based on analysis of 120,000+ dermatological images
      </p>
    </div>
  );
}
