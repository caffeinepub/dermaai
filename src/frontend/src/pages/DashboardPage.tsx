import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  CalendarDays,
  PlusCircle,
  ScanLine,
  TrendingUp,
} from "lucide-react";
import { AnalysisCard } from "../components/AnalysisCard";
import { EmptyState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import { useAnalyses, useDeleteAnalysis } from "../hooks/useAnalyses";
import type { AnalysisPublic } from "../types/index";

function formatDate(ts: bigint) {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  iconColor?: string;
  bgColor?: string;
}

function StatCard({
  icon: Icon,
  label,
  value,
  iconColor = "text-primary",
  bgColor = "bg-primary/10",
}: StatCardProps) {
  return (
    <div className="card-bordered flex items-center gap-3 p-4">
      <div
        className={`w-10 h-10 rounded-xl ${bgColor} flex items-center justify-center flex-shrink-0`}
      >
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-semibold text-foreground truncate">{value}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: analyses, isLoading } = useAnalyses();
  const { mutate: deleteAnalysis, isPending: isDeleting } = useDeleteAnalysis();

  const totalScans = analyses?.length ?? 0;
  const latestAnalysis = analyses?.[0] as AnalysisPublic | undefined;
  const latestDisease = latestAnalysis?.prediction?.disease ?? "—";
  const latestDate = latestAnalysis
    ? formatDate(latestAnalysis.createdAt)
    : "—";

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        {/* Welcome header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="section-header">Your Dashboard</h1>
            <p className="text-medical-hint mt-1">
              Track your skin health and analysis history
            </p>
          </div>
          <Button
            onClick={() => navigate({ to: "/analysis" })}
            className="flex-shrink-0"
            data-ocid="new-scan-btn"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            New Analysis
          </Button>
        </div>

        {/* Stats row */}
        {!isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            <StatCard
              icon={ScanLine}
              label="Total Analyses"
              value={String(totalScans)}
              iconColor="text-primary"
              bgColor="bg-primary/10"
            />
            <StatCard
              icon={Activity}
              label="Latest Prediction"
              value={latestDisease}
              iconColor="text-accent-foreground"
              bgColor="bg-accent/40"
            />
            <StatCard
              icon={CalendarDays}
              label="Last Analysis"
              value={latestDate}
              iconColor="text-muted-foreground"
              bgColor="bg-muted"
            />
          </div>
        )}

        {/* Analysis grid / empty */}
        {isLoading ? (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-44 w-full rounded-xl" />
              ))}
            </div>
          </div>
        ) : !analyses || analyses.length === 0 ? (
          <EmptyState onNewScan={() => navigate({ to: "/analysis" })} />
        ) : (
          <>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <h2 className="font-semibold text-foreground">
                Analysis History
              </h2>
              <span className="text-xs text-muted-foreground ml-auto">
                {totalScans} scan{totalScans !== 1 ? "s" : ""}
              </span>
            </div>
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
              data-ocid="analysis-grid"
            >
              {analyses.map((a) => (
                <AnalysisCard
                  key={a.id}
                  analysis={a}
                  onDelete={deleteAnalysis}
                  isDeleting={isDeleting}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
