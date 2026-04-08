import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useNavigate } from "@tanstack/react-router";
import { Calendar, Microscope, Trash2 } from "lucide-react";
import { useState } from "react";
import type { AnalysisPublic } from "../types/index";

function formatDate(ts: bigint) {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function confidenceVariant(
  confidence: number,
): "default" | "secondary" | "outline" {
  const pct = Math.round(confidence * 100);
  if (pct >= 80) return "default";
  if (pct >= 60) return "secondary";
  return "outline";
}

interface AnalysisCardProps {
  analysis: AnalysisPublic;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

export function AnalysisCard({
  analysis,
  onDelete,
  isDeleting,
}: AnalysisCardProps) {
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const confidence = Math.round(analysis.prediction.confidence * 100);

  function handleNavigate() {
    navigate({ to: "/analysis/$id", params: { id: analysis.id } });
  }

  function handleDelete() {
    onDelete(analysis.id);
    setConfirmOpen(false);
  }

  return (
    // Outer article: visual card shell only — no click handler
    <article
      className="card-bordered flex flex-col overflow-hidden p-0 hover:shadow-md transition-smooth group relative"
      data-ocid="analysis-card"
    >
      {/* Image area — clickable button for navigation, delete sits outside */}
      <div className="relative w-full aspect-square bg-muted overflow-hidden">
        {/* Navigation button covers the image area only */}
        <button
          type="button"
          className="absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={`View analysis: ${analysis.prediction.disease}`}
          onClick={handleNavigate}
        />
        {analysis.imageUrl ? (
          <img
            src={analysis.imageUrl}
            alt={`Skin scan — ${analysis.prediction.disease}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth pointer-events-none"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted pointer-events-none">
            <Microscope className="w-8 h-8 text-muted-foreground" />
          </div>
        )}

        {/* Delete button — rendered after the nav button so it stacks on top */}
        <div className="absolute top-2 right-2 z-10">
          <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 bg-card/80 hover:bg-destructive hover:text-destructive-foreground text-destructive opacity-0 group-hover:opacity-100 transition-smooth rounded-lg backdrop-blur-sm"
                aria-label="Delete this analysis"
                data-ocid="delete-analysis-trigger"
                onClick={(e) => e.stopPropagation()}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </DialogTrigger>
            <DialogContent data-ocid="delete-confirm-dialog">
              <DialogHeader>
                <DialogTitle>Delete Analysis</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete this skin analysis? This
                  action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  onClick={() => setConfirmOpen(false)}
                  data-ocid="delete-cancel-btn"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  data-ocid="delete-confirm-btn"
                >
                  {isDeleting ? "Deleting…" : "Delete"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Card content — also navigable on click */}
      <button
        type="button"
        className="p-3 flex flex-col gap-1.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        onClick={handleNavigate}
        tabIndex={-1}
        aria-hidden="true"
      >
        <p
          className="font-semibold text-sm text-foreground leading-tight line-clamp-2 min-h-[2.5rem]"
          title={analysis.prediction.disease}
        >
          {analysis.prediction.disease}
        </p>
        <Badge
          variant={confidenceVariant(analysis.prediction.confidence)}
          className="w-fit text-xs"
        >
          {confidence}% confidence
        </Badge>
        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
          <Calendar className="w-3 h-3 flex-shrink-0" />
          {formatDate(analysis.createdAt)}
        </p>
      </button>
    </article>
  );
}
