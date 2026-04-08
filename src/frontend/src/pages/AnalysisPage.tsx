import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Camera,
  CheckCircle,
  Loader2,
  MapPin,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { CameraCapture } from "../components/CameraCapture";
import { Layout } from "../components/Layout";
import { NearbyDoctors } from "../components/NearbyDoctors";
import { ResultsCard } from "../components/ResultsCard";
import { SymptomForm } from "../components/SymptomForm";
import { useCreateAnalysis, useRunAnalysis } from "../hooks/useAnalyses";
import type { Prediction, SymptomInput } from "../types/index";

type Step = "capture" | "symptoms" | "results";

const DEFAULT_SYMPTOMS: SymptomInput = {
  itching: false,
  pain: false,
  redness: false,
  swelling: false,
  drySkin: false,
  duration: "",
  ageGroup: "",
  notes: "",
};

function StepBadge({
  number,
  active,
  done,
}: {
  number: number;
  active: boolean;
  done: boolean;
}) {
  return (
    <span
      className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold flex-shrink-0 ${
        done
          ? "bg-accent text-accent-foreground"
          : active
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground"
      }`}
    >
      {done ? <CheckCircle className="w-3.5 h-3.5" /> : number}
    </span>
  );
}

export default function AnalysisPage() {
  const navigate = useNavigate();
  const { mutateAsync: runAnalysis, isPending: isRunning } = useRunAnalysis();
  const { mutateAsync: createAnalysis, isPending: isCreating } =
    useCreateAnalysis();

  const [step, setStep] = useState<Step>("capture");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [showCamera, setShowCamera] = useState(false);
  const [symptoms, setSymptoms] = useState<SymptomInput>(DEFAULT_SYMPTOMS);
  const [formErrors, setFormErrors] = useState<{
    duration?: string;
    ageGroup?: string;
  }>({});
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [symptomLabels, setSymptomLabels] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const isLoading = isRunning || isCreating;

  // --- Image selection ---
  const handleFileSelected = (file: File) => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setImageUrl(url);
    setShowCamera(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelected(file);
  };

  const handleContinueToSymptoms = () => {
    if (!previewUrl) {
      toast.error("Please capture or upload a photo first.");
      return;
    }
    setStep("symptoms");
  };

  const resetCapture = () => {
    setPreviewUrl("");
    setImageUrl("");
    setStep("capture");
    setPrediction(null);
    setSymptomLabels([]);
  };

  // --- Analysis submission ---
  const validateSymptoms = (): boolean => {
    const errs: { duration?: string; ageGroup?: string } = {};
    if (!symptoms.duration) errs.duration = "Please select a duration.";
    if (!symptoms.ageGroup) errs.ageGroup = "Please select an age group.";
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAnalyze = async () => {
    if (!validateSymptoms()) return;

    const activeSymptoms = (
      ["itching", "pain", "redness", "swelling", "drySkin"] as const
    )
      .filter((k) => symptoms[k])
      .map((k) =>
        k === "drySkin" ? "Dry Skin" : k.charAt(0).toUpperCase() + k.slice(1),
      );

    try {
      const pred = await runAnalysis({ imageUrl, symptoms });
      setPrediction(pred);
      setSymptomLabels(activeSymptoms);
      await createAnalysis({ imageUrl, symptoms });
      toast.success("Analysis saved!");
      setStep("results");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Analysis failed. Please try again.",
      );
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto">
        <h1 className="section-header mb-1">New Skin Analysis</h1>
        <p className="text-medical-hint mb-6">
          Follow the steps below to get your AI-powered skin assessment.
        </p>

        {/* ── Step 1: Image Capture ─────────────────────────────────── */}
        <div className="card-bordered mb-4">
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <StepBadge
              number={1}
              active={step === "capture"}
              done={step === "symptoms" || step === "results"}
            />
            Capture or Upload Photo
          </h2>

          {previewUrl && !showCamera ? (
            <div className="relative mb-4">
              <img
                src={previewUrl}
                alt="Selected skin area"
                className="w-full object-cover rounded-xl border border-border"
                style={{ maxHeight: 240 }}
              />
              <div className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-medium shadow-sm">
                <CheckCircle className="w-3 h-3" /> Photo selected
              </div>
            </div>
          ) : !showCamera ? (
            <div className="border-2 border-dashed border-border rounded-xl p-10 flex flex-col items-center text-center bg-muted/30 mb-4">
              <Camera className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">
                Take or upload a clear photo of the affected skin area
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Good lighting and close-up gives better results
              </p>
            </div>
          ) : null}

          {showCamera && (
            <div className="mb-4">
              <CameraCapture
                onCapture={handleFileSelected}
                onClose={() => setShowCamera(false)}
              />
            </div>
          )}

          {!showCamera && step === "capture" && (
            <>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 btn-lg"
                  onClick={() => fileInputRef.current?.click()}
                  data-ocid="upload-image-btn"
                >
                  <Upload className="w-5 h-5 mr-2" /> Upload Photo
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <Button
                  className="flex-1 btn-lg"
                  onClick={() => setShowCamera(true)}
                  data-ocid="take-photo-btn"
                >
                  <Camera className="w-5 h-5 mr-2" /> Take Photo
                </Button>
              </div>

              {previewUrl && (
                <Button
                  className="w-full mt-3"
                  onClick={handleContinueToSymptoms}
                  data-ocid="continue-to-symptoms-btn"
                >
                  Continue to Symptoms →
                </Button>
              )}
            </>
          )}

          {(step === "symptoms" || step === "results") &&
            !showCamera &&
            previewUrl && (
              <button
                type="button"
                className="text-xs text-primary underline underline-offset-2 mt-1 hover:text-primary/70 transition-smooth"
                onClick={resetCapture}
                data-ocid="change-photo-btn"
              >
                Change photo
              </button>
            )}
        </div>

        {/* ── Step 2: Symptoms ──────────────────────────────────────── */}
        {(step === "symptoms" || step === "results") && (
          <div className="card-bordered mb-4">
            <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <StepBadge
                number={2}
                active={step === "symptoms"}
                done={step === "results"}
              />
              Describe Your Symptoms
            </h2>

            {step === "symptoms" ? (
              <>
                <SymptomForm
                  symptoms={symptoms}
                  onChange={(s) => {
                    setSymptoms(s);
                    setFormErrors({});
                  }}
                  errors={formErrors}
                />

                <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-3 mt-4 mb-4">
                  <p className="text-xs text-muted-foreground flex gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-destructive flex-shrink-0 mt-0.5" />
                    AI results are informational only and not a medical
                    diagnosis. Always consult a dermatologist.
                  </p>
                </div>

                <Button
                  className="w-full btn-lg"
                  onClick={handleAnalyze}
                  disabled={isLoading}
                  data-ocid="analyze-btn"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />{" "}
                      Analyzing…
                    </>
                  ) : (
                    "Analyze My Skin →"
                  )}
                </Button>
              </>
            ) : (
              <div className="flex flex-wrap gap-2">
                {symptomLabels.length > 0 ? (
                  symptomLabels.map((s) => (
                    <span
                      key={s}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {s}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-muted-foreground">
                    No symptoms selected
                  </span>
                )}
                {symptoms.duration && (
                  <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                    Duration: {symptoms.duration}
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── Step 3: Results ───────────────────────────────────────── */}
        {step === "results" && prediction && (
          <div className="mb-4">
            <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <StepBadge number={3} active done={false} />
              Your Results
            </h2>

            <ResultsCard
              prediction={prediction}
              imageUrl={previewUrl}
              symptoms={symptomLabels}
            />

            <div className="mt-6">
              <h3 className="section-header text-lg mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> Nearby
                Dermatologists
              </h3>
              <NearbyDoctors />
            </div>

            <Button
              className="w-full btn-lg mt-6"
              onClick={() => navigate({ to: "/dashboard" })}
              data-ocid="save-analysis-btn"
            >
              View My Dashboard →
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
