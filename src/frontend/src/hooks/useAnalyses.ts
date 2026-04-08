import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackendActor } from "../api/backend";
import type { AnalysisPublic, SymptomInput } from "../types/index";

export function useAnalyses() {
  const { actor, isFetching } = useBackendActor();

  return useQuery<AnalysisPublic[]>({
    queryKey: ["analyses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAnalyses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAnalysis(id: string) {
  const { actor, isFetching } = useBackendActor();

  return useQuery<AnalysisPublic | null>({
    queryKey: ["analysis", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAnalysis(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateAnalysis() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      imageUrl,
      symptoms,
    }: { imageUrl: string; symptoms: SymptomInput }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAnalysis(imageUrl, symptoms);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["analyses"] });
    },
  });
}

export function useRunAnalysis() {
  const { actor } = useBackendActor();

  return useMutation({
    mutationFn: async ({
      imageUrl,
      symptoms,
    }: { imageUrl: string; symptoms: SymptomInput }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.runAnalysis(imageUrl, symptoms);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
  });
}

export function useDeleteAnalysis() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteAnalysis(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["analyses"] });
    },
  });
}
