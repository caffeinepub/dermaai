import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  Camera,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const FEATURES = [
  {
    icon: Camera,
    title: "Camera Analysis",
    description:
      "Capture or upload a photo of your skin and let AI do the rest. No equipment needed.",
    color: "text-primary",
    bg: "bg-secondary",
  },
  {
    icon: Brain,
    title: "AI Prediction",
    description:
      "Advanced AI identifies potential conditions like eczema, acne, and psoriasis with confidence scores.",
    color: "text-accent-foreground",
    bg: "bg-accent/40",
  },
  {
    icon: MapPin,
    title: "Doctor Finder",
    description:
      "Find certified dermatologists near you with ratings, distances, and direct map directions.",
    color: "text-primary",
    bg: "bg-secondary",
  },
];

const TRUST_POINTS = [
  "Analyzed from 120,000+ medical images",
  "Secure & private — your data stays yours",
  "Instant results, no waiting",
];

export default function LandingPage() {
  const { login, isLoading } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
              <Stethoscope className="w-4 h-4 text-primary" />
            </div>
            <span className="font-display font-semibold text-foreground text-base tracking-tight">
              DermaAI
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={login}
            disabled={isLoading}
            data-ocid="header-login-btn"
            className="text-sm"
          >
            {isLoading ? "Loading…" : "Sign In"}
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 pt-14 pb-10 text-center bg-background">
        <div className="max-w-2xl mx-auto w-full">
          <Badge
            variant="secondary"
            className="mb-6 gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-accent/40 text-accent-foreground border-0"
          >
            <ShieldCheck className="w-3 h-3" />
            AI-Powered Skin Health Assistant
          </Badge>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight mb-5">
            Your personal <span className="text-primary">AI dermatology</span>{" "}
            assistant
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-xl mx-auto">
            Snap a photo of your skin, describe your symptoms, and get instant
            AI-powered insights — then find a dermatologist near you.
          </p>

          {/* Trust points */}
          <ul className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-10">
            {TRUST_POINTS.map((pt) => (
              <li
                key={pt}
                className="flex items-center gap-1.5 text-sm text-muted-foreground"
              >
                <CheckCircle2 className="w-4 h-4 text-accent-foreground flex-shrink-0" />
                {pt}
              </li>
            ))}
          </ul>

          <Button
            className="btn-lg w-full sm:w-auto rounded-2xl shadow-md"
            onClick={login}
            disabled={isLoading}
            data-ocid="hero-login-btn"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Loading…
              </span>
            ) : (
              "Get Started — It's Free"
            )}
          </Button>

          <p className="mt-4 text-xs text-muted-foreground">
            Secure login via Internet Identity · No email required
          </p>
        </div>

        {/* Hero image */}
        <div className="mt-12 w-full max-w-sm mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-secondary/50 shadow-lg border border-border">
            <img
              src="/assets/generated/dermaai-hero.dim_600x500.png"
              alt="DermaAI skin analysis interface"
              className="w-full h-auto object-cover"
              loading="eager"
            />
            {/* Floating confidence badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-xl p-3 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-foreground">
                  AI Analysis Confidence
                </span>
                <span className="text-xs font-semibold text-accent-foreground">
                  94%
                </span>
              </div>
              <div className="confidence-meter">
                <div className="confidence-fill" style={{ width: "94%" }} />
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                Eczema (Atopic Dermatitis) detected
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/30 border-t border-border px-4 py-14">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-header text-center mb-2">How DermaAI works</h2>
          <p className="text-muted-foreground text-center text-sm mb-10">
            Three simple steps to understand your skin health
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, description, color, bg }) => (
              <Card
                key={title}
                className="border border-border shadow-sm hover:shadow-md transition-smooth"
              >
                <CardContent className="p-6 flex flex-col gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center`}
                  >
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-base">
                    {title}
                  </h3>
                  <p className="text-medical-hint">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-background px-4 py-10 border-t border-border">
        <div className="max-w-2xl mx-auto">
          <div className="bg-secondary/60 border border-primary/20 rounded-2xl p-5 flex gap-3">
            <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-foreground mb-1">
                AI Disclaimer
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Results generated by DermaAI are for informational purposes only
                and may not always be accurate. This tool does not replace
                professional medical diagnosis. Always consult a certified
                dermatologist for confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-secondary px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-3">
            Ready to check your skin?
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Join thousands using DermaAI to stay on top of their skin health.
          </p>
          <Button
            className="btn-lg w-full sm:w-auto rounded-2xl"
            onClick={login}
            disabled={isLoading}
            data-ocid="cta-login-btn"
          >
            Start Free Analysis
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-5 px-4 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} DermaAI. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
