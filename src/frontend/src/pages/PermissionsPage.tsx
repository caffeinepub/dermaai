import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  Camera,
  CheckCircle2,
  Info,
  MapPin,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useSavePermissions } from "../hooks/usePermissions";

type PermissionKey = "camera" | "location" | "dataUsage";

interface PermissionConfig {
  key: PermissionKey;
  icon: React.ElementType;
  title: string;
  reason: string;
  impact: string;
  iconBg: string;
  iconColor: string;
}

const PERMISSIONS: PermissionConfig[] = [
  {
    key: "camera",
    icon: Camera,
    title: "Camera Access",
    reason:
      "Allows you to take photos of affected skin areas directly within the app for instant AI analysis.",
    impact: "If denied, you can still upload images from your gallery.",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    key: "location",
    icon: MapPin,
    title: "Location Access (GPS)",
    reason:
      "Uses your location to find certified dermatologists near you and show directions.",
    impact: "If denied, the nearby doctor finder will be disabled.",
    iconBg: "bg-accent/20",
    iconColor: "text-accent-foreground",
  },
  {
    key: "dataUsage",
    icon: ShieldCheck,
    title: "Data Usage for AI Analysis",
    reason:
      "Your images and symptoms are processed by our AI model to generate a skin condition prediction.",
    impact:
      "If denied, AI analysis will not be available and the app cannot function.",
    iconBg: "bg-secondary/60",
    iconColor: "text-secondary-foreground",
  },
];

export default function PermissionsPage() {
  const navigate = useNavigate();
  const { mutateAsync: savePermissions, isPending } = useSavePermissions();

  const [perms, setPerms] = useState<Record<PermissionKey, boolean>>({
    camera: true,
    location: true,
    dataUsage: true,
  });

  const togglePerm = (key: PermissionKey, value: boolean) => {
    setPerms((prev) => ({ ...prev, [key]: value }));
  };

  const handleContinue = async () => {
    try {
      await savePermissions({
        cameraGranted: perms.camera,
        locationGranted: perms.location,
        dataUsageGranted: perms.dataUsage,
      });
      toast.success("Preferences saved");
      navigate({ to: "/dashboard" });
    } catch {
      toast.error("Failed to save preferences. Please try again.");
    }
  };

  return (
    <Layout noPadding>
      <div className="min-h-[calc(100vh-4rem)] bg-background py-10 px-4">
        <div className="max-w-lg mx-auto space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-2">
              <ShieldCheck className="w-7 h-7 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-foreground tracking-tight">
              Privacy &amp; Permissions
            </h1>
            <p className="text-medical-hint max-w-sm mx-auto">
              DermaAI needs a few permissions to work. You can allow or deny
              each one — your choices are respected.
            </p>
          </div>

          {/* Consent Banner */}
          <div
            className="flex gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5"
            data-ocid="consent-banner"
          >
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground leading-relaxed">
              Your image and symptom data will be used{" "}
              <strong>only for AI-based analysis</strong>. Data will not be
              shared without your permission.
            </p>
          </div>

          {/* Permission Cards */}
          <div className="space-y-3" data-ocid="permission-cards">
            {PERMISSIONS.map(
              ({
                key,
                icon: Icon,
                title,
                reason,
                impact,
                iconBg,
                iconColor,
              }) => (
                <div
                  key={key}
                  className="card-bordered flex flex-col gap-3"
                  data-ocid={`perm-card-${key}`}
                >
                  {/* Card header */}
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${iconBg} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm">
                        {title}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                        {reason}
                      </p>
                    </div>
                  </div>

                  {/* Impact note */}
                  {!perms[key] && (
                    <div className="flex items-start gap-2 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/30">
                      <XCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-destructive">{impact}</p>
                    </div>
                  )}

                  {/* Allow / Deny toggle buttons */}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => togglePerm(key, true)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        perms[key]
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-card text-muted-foreground border-border hover:bg-muted/50"
                      }`}
                      aria-pressed={perms[key]}
                      data-ocid={`allow-${key}-btn`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Allow
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePerm(key, false)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        !perms[key]
                          ? "bg-destructive/10 text-destructive border-destructive/30 shadow-sm"
                          : "bg-card text-muted-foreground border-border hover:bg-muted/50"
                      }`}
                      aria-pressed={!perms[key]}
                      data-ocid={`deny-${key}-btn`}
                    >
                      <XCircle className="w-4 h-4" />
                      Deny
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>

          {/* Summary of denied permissions */}
          {(!perms.camera || !perms.location || !perms.dataUsage) && (
            <div className="flex gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/10">
              <Info className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="text-sm text-destructive space-y-1">
                <p className="font-medium">Some features will be limited:</p>
                <ul className="list-disc list-inside space-y-0.5 text-xs">
                  {!perms.camera && (
                    <li>Camera capture disabled — use file upload instead</li>
                  )}
                  {!perms.location && (
                    <li>Nearby doctor finder will not be available</li>
                  )}
                  {!perms.dataUsage && (
                    <li>AI analysis requires data usage permission</li>
                  )}
                </ul>
              </div>
            </div>
          )}

          {/* Continue CTA */}
          <div className="pb-6">
            <Button
              className="w-full btn-lg"
              onClick={handleContinue}
              disabled={isPending}
              data-ocid="continue-permissions-btn"
            >
              {isPending ? "Saving…" : "Continue to Dashboard"}
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              You can update your preferences at any time from Settings.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
