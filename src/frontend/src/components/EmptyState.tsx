import { Button } from "@/components/ui/button";
import { PlusCircle, ScanLine, Shield, Sparkles } from "lucide-react";

interface EmptyStateProps {
  onNewScan: () => void;
}

export function EmptyState({ onNewScan }: EmptyStateProps) {
  return (
    <div
      className="card-bordered flex flex-col items-center text-center py-14 px-6"
      data-ocid="empty-state"
    >
      {/* Illustration placeholder */}
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
          <ScanLine className="w-12 h-12 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-accent flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-accent-foreground" />
        </div>
      </div>

      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        No analyses yet
      </h3>
      <p className="text-medical-hint mb-2 max-w-xs">
        Start your first skin analysis to get AI-powered insights about your
        skin health.
      </p>
      <p className="text-xs text-muted-foreground mb-8 max-w-xs">
        Capture or upload a photo, describe your symptoms, and receive a
        detailed skin condition report in seconds.
      </p>

      {/* Features preview */}
      <div className="flex gap-6 mb-8 text-left">
        {[
          {
            icon: ScanLine,
            title: "AI Detection",
            desc: "Identify 5+ skin conditions",
          },
          {
            icon: Shield,
            title: "Private & Secure",
            desc: "Your data stays protected",
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-2.5 max-w-[140px]">
            <div className="w-8 h-8 rounded-lg bg-accent/40 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon className="w-4 h-4 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground leading-snug">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Button
        onClick={onNewScan}
        size="lg"
        className="btn-lg w-full max-w-xs"
        data-ocid="empty-new-scan-btn"
      >
        <PlusCircle className="w-5 h-5 mr-2" />
        Start Your First Analysis
      </Button>
    </div>
  );
}
