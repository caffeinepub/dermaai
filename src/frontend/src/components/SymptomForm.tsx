import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  Droplets,
  Flame,
  HandMetal,
  Layers,
  Wind,
} from "lucide-react";
import type { SymptomInput } from "../types/index";

const SYMPTOM_KEYS = [
  "itching",
  "pain",
  "redness",
  "swelling",
  "drySkin",
] as const;
type SymptomKey = (typeof SYMPTOM_KEYS)[number];

const SYMPTOM_META: Record<
  SymptomKey,
  { label: string; icon: React.ReactNode }
> = {
  itching: { label: "Itching", icon: <HandMetal className="w-4 h-4" /> },
  pain: { label: "Pain", icon: <Activity className="w-4 h-4" /> },
  redness: { label: "Redness", icon: <Flame className="w-4 h-4" /> },
  swelling: { label: "Swelling", icon: <Layers className="w-4 h-4" /> },
  drySkin: { label: "Dry Skin", icon: <Wind className="w-4 h-4" /> },
};

export const DURATION_OPTIONS = [
  "Less than 1 week",
  "1–2 weeks",
  "2–4 weeks",
  "Over 1 month",
];

export const AGE_GROUPS = ["Under 18", "18–35", "36–50", "Over 50"];

interface SymptomFormProps {
  symptoms: SymptomInput;
  onChange: (symptoms: SymptomInput) => void;
  errors?: { duration?: string; ageGroup?: string };
}

export function SymptomForm({ symptoms, onChange, errors }: SymptomFormProps) {
  const toggle = (key: SymptomKey) =>
    onChange({ ...symptoms, [key]: !symptoms[key] });

  return (
    <div className="space-y-5">
      {/* Symptom checkboxes */}
      <div>
        <p className="text-sm font-medium text-foreground mb-3 flex items-center gap-1.5">
          <Droplets className="w-4 h-4 text-primary" />
          What symptoms do you have?
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SYMPTOM_KEYS.map((key) => {
            const { label, icon } = SYMPTOM_META[key];
            const checked = !!symptoms[key];
            return (
              <button
                key={key}
                type="button"
                className={`flex items-center gap-2.5 p-3 rounded-xl border transition-smooth cursor-pointer select-none text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  checked
                    ? "border-primary/50 bg-secondary/60"
                    : "border-border bg-card hover:bg-muted/40"
                }`}
                onClick={() => toggle(key)}
                aria-pressed={checked}
                data-ocid={`symptom-${key}`}
              >
                <Checkbox
                  id={`sym-${key}`}
                  checked={checked}
                  onCheckedChange={() => toggle(key)}
                  aria-hidden="true"
                  tabIndex={-1}
                />
                <span className="flex items-center gap-1.5 text-sm min-w-0">
                  <span className="text-muted-foreground">{icon}</span>
                  <span className="truncate">{label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Duration */}
      <div>
        <Label
          htmlFor="duration-select"
          className="text-sm font-medium mb-1.5 block"
        >
          How long have you had these symptoms?{" "}
          <span className="text-destructive">*</span>
        </Label>
        <Select
          value={symptoms.duration || ""}
          onValueChange={(v) => onChange({ ...symptoms, duration: v })}
        >
          <SelectTrigger
            id="duration-select"
            data-ocid="duration-select"
            className={
              errors?.duration ? "border-destructive ring-destructive/20" : ""
            }
          >
            <SelectValue placeholder="Select duration…" />
          </SelectTrigger>
          <SelectContent>
            {DURATION_OPTIONS.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors?.duration && (
          <p className="text-xs text-destructive mt-1">{errors.duration}</p>
        )}
      </div>

      {/* Age group */}
      <div>
        <Label
          htmlFor="age-select"
          className="text-sm font-medium mb-1.5 block"
        >
          Your age group <span className="text-destructive">*</span>
        </Label>
        <Select
          value={symptoms.ageGroup || ""}
          onValueChange={(v) => onChange({ ...symptoms, ageGroup: v })}
        >
          <SelectTrigger
            id="age-select"
            data-ocid="age-select"
            className={
              errors?.ageGroup ? "border-destructive ring-destructive/20" : ""
            }
          >
            <SelectValue placeholder="Select age group…" />
          </SelectTrigger>
          <SelectContent>
            {AGE_GROUPS.map((a) => (
              <SelectItem key={a} value={a}>
                {a}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors?.ageGroup && (
          <p className="text-xs text-destructive mt-1">{errors.ageGroup}</p>
        )}
      </div>

      {/* Notes */}
      <div>
        <Label
          htmlFor="notes-input"
          className="text-sm font-medium mb-1.5 block"
        >
          Additional details{" "}
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Textarea
          id="notes-input"
          placeholder="Any other details about the affected area? E.g. flaking, oozing, recently used products…"
          value={symptoms.notes ?? ""}
          onChange={(e) => onChange({ ...symptoms, notes: e.target.value })}
          className="resize-none"
          rows={3}
          data-ocid="notes-input"
        />
      </div>
    </div>
  );
}
