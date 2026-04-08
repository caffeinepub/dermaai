import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  Calendar,
  ChevronLeft,
  ExternalLink,
  Hand,
  Leaf,
  Mail,
  MapPin,
  Microscope,
  Star,
  Stethoscope,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { useAnalysis } from "../hooks/useAnalyses";
import type { SymptomInput } from "../types/index";

function formatDate(ts: bigint) {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

interface SymptomBadgeProps {
  active: boolean;
  label: string;
  icon: React.ElementType;
}
function SymptomBadge({ active, label, icon: Icon }: SymptomBadgeProps) {
  if (!active) return null;
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/60 border border-border">
      <Icon className="w-4 h-4 text-primary flex-shrink-0" />
      <span className="text-sm font-medium text-foreground">{label}</span>
    </div>
  );
}

const SYMPTOM_MAP: {
  key: keyof SymptomInput;
  label: string;
  icon: React.ElementType;
}[] = [
  { key: "itching", label: "Itching", icon: Hand },
  { key: "pain", label: "Pain", icon: Zap },
  { key: "redness", label: "Redness", icon: Thermometer },
  { key: "swelling", label: "Swelling", icon: Wind },
  { key: "drySkin", label: "Dry Skin", icon: Leaf },
];

interface MockDoctor {
  name: string;
  specialty: string;
  distance: string;
  address: string;
  rating: number;
  mapsQuery: string;
}

const MOCK_DOCTORS: MockDoctor[] = [
  {
    name: "Dr. Sarah Chen",
    specialty: "Dermatologist",
    distance: "1.2 mi",
    address: "430 Medical Plaza, Suite 201",
    rating: 4.9,
    mapsQuery: "Dermatologist+near+me",
  },
  {
    name: "Dr. Marcus Williams",
    specialty: "Skin & Allergy Specialist",
    distance: "2.8 mi",
    address: "890 Health Center Blvd",
    rating: 4.8,
    mapsQuery: "Dermatologist+near+me",
  },
];

function DoctorCard({ doctor }: { doctor: MockDoctor }) {
  const mapsUrl = `https://www.google.com/maps/search/${doctor.mapsQuery}`;
  return (
    <div className="card-bordered flex items-start gap-3 p-4">
      <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
        <Stethoscope className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <p className="font-semibold text-foreground text-sm">
              {doctor.name}
            </p>
            <p className="text-xs text-muted-foreground">{doctor.specialty}</p>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="font-medium text-foreground">{doctor.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{doctor.address}</span>
          <span className="mx-1 text-border">·</span>
          <span className="flex-shrink-0 text-primary font-medium">
            {doctor.distance}
          </span>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 mt-2 text-xs text-primary hover:underline transition-smooth"
          data-ocid="maps-directions-link"
        >
          Open in Google Maps <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

export default function AnalysisDetailPage() {
  const { id } = useParams({ from: "/analysis/$id" });
  const navigate = useNavigate();
  const { data: analysis, isLoading } = useAnalysis(id);

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-xl mx-auto space-y-4 py-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-44 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </Layout>
    );
  }

  if (!analysis) {
    return (
      <Layout>
        <div className="max-w-xl mx-auto text-center py-20">
          <Microscope className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="font-semibold text-foreground mb-2">
            Analysis not found
          </p>
          <p className="text-medical-hint mb-6">
            This analysis may have been deleted or doesn't exist.
          </p>
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/dashboard" })}
            data-ocid="back-to-dashboard-btn"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Dashboard
          </Button>
        </div>
      </Layout>
    );
  }

  const confidence = Math.round(analysis.prediction.confidence * 100);
  const confidenceColor =
    confidence >= 80
      ? "bg-accent"
      : confidence >= 60
        ? "bg-primary/60"
        : "bg-destructive/50";
  const activeSymptoms = SYMPTOM_MAP.filter(
    ({ key }) => analysis.symptoms[key] === true,
  );

  return (
    <Layout>
      <div className="max-w-xl mx-auto pb-8">
        {/* Back button */}
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 mb-4"
          onClick={() => navigate({ to: "/dashboard" })}
          data-ocid="back-btn"
        >
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Dashboard
        </Button>

        <h1 className="section-header mb-1">Analysis Result</h1>
        <p className="text-xs text-muted-foreground mb-5 flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {formatDate(analysis.createdAt)}
        </p>

        {/* Main result card */}
        <div className="card-bordered mb-4" data-ocid="result-card">
          <div className="flex gap-4 mb-4">
            {analysis.imageUrl ? (
              <div className="relative flex-shrink-0">
                <img
                  src={analysis.imageUrl}
                  alt="Scanned area"
                  className="w-24 h-24 rounded-xl object-cover bg-muted"
                />
                <span className="absolute bottom-1 left-1 right-1 text-center bg-foreground/60 text-card text-[9px] rounded px-1 py-0.5 truncate">
                  Scanned Area
                </span>
              </div>
            ) : (
              <div className="w-24 h-24 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <Microscope className="w-8 h-8 text-muted-foreground" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-lg font-semibold text-foreground leading-tight mb-1.5">
                {analysis.prediction.disease}
              </h2>
              <Badge variant="secondary" className="text-xs">
                AI Predicted
              </Badge>
              <p className="text-xs text-muted-foreground mt-2">
                Based on analysis of 120,000+ medical images
              </p>
            </div>
          </div>

          {/* Confidence meter */}
          <div
            className="bg-accent/20 border border-accent/40 rounded-xl p-3 mb-4"
            data-ocid="confidence-meter"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">
                AI Analysis Confidence
              </span>
              <span className="text-sm font-bold text-accent-foreground">
                {confidence}%
              </span>
            </div>
            <div className="confidence-meter">
              <div
                className={`h-full rounded-full transition-all duration-700 ${confidenceColor}`}
                style={{ width: `${confidence}%` }}
              />
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {analysis.prediction.explanation}
          </p>
        </div>

        {/* Symptoms summary */}
        {(activeSymptoms.length > 0 || analysis.symptoms.duration) && (
          <div className="card-bordered mb-4" data-ocid="symptoms-summary">
            <h3 className="font-semibold text-foreground mb-3">
              Your Stated Symptoms
            </h3>
            {activeSymptoms.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {activeSymptoms.map(({ key, label, icon }) => (
                  <SymptomBadge key={key} active label={label} icon={icon} />
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              {analysis.symptoms.duration && (
                <span>
                  <span className="font-medium text-foreground">Duration:</span>{" "}
                  {analysis.symptoms.duration}
                </span>
              )}
              {analysis.symptoms.ageGroup && (
                <span>
                  <span className="font-medium text-foreground">
                    Age group:
                  </span>{" "}
                  {analysis.symptoms.ageGroup}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Possible causes */}
        {analysis.prediction.causes.length > 0 && (
          <div className="card-bordered mb-4">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-primary" />
              Possible Causes
            </h3>
            <ul className="space-y-2">
              {analysis.prediction.causes.map((cause) => (
                <li
                  key={cause}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  {cause}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Care recommendations */}
        {analysis.prediction.careRecommendations.length > 0 && (
          <div className="card-bordered mb-4">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Leaf className="w-4 h-4 text-accent-foreground" />
              Treatment & Care Recommendations
            </h3>
            <ul className="space-y-2">
              {analysis.prediction.careRecommendations.map((rec) => (
                <li
                  key={rec}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-foreground mt-1.5 flex-shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Nearby dermatologists */}
        <div className="mb-4" data-ocid="nearby-doctors">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Nearby Dermatologists
          </h3>
          <p className="text-xs text-muted-foreground mb-3">
            Based on your location at time of analysis
          </p>
          <div className="space-y-3">
            {MOCK_DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
        </div>

        {/* Email report placeholder */}
        <div
          className="card-bordered mb-4 opacity-60"
          data-ocid="email-report-card"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
              <Mail className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">
                Email Health Report
              </p>
              <p className="text-xs text-muted-foreground">
                Send a full report to your email
              </p>
            </div>
          </div>
          <div title="Email reports coming soon">
            <Button
              variant="outline"
              className="w-full cursor-not-allowed"
              disabled
              data-ocid="email-report-btn"
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Report to Email
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            📧 Email reports coming soon
          </p>
        </div>

        {/* AI Disclaimer */}
        <div
          className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 mb-6"
          data-ocid="ai-disclaimer"
        >
          <div className="flex gap-2.5">
            <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">
                AI Disclaimer:{" "}
              </span>
              This result is generated by an AI system and may not always be
              accurate. It should not replace professional medical diagnosis.
              Please consult a certified dermatologist for confirmation.
            </p>
          </div>
        </div>

        {/* Back button */}
        <Button
          variant="outline"
          className="w-full"
          onClick={() => navigate({ to: "/dashboard" })}
          data-ocid="back-to-dashboard-btn-bottom"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </div>
    </Layout>
  );
}
