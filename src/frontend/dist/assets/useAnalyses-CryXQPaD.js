import { g as useBackendActor, h as useMutation, i as useQueryClient, k as useQuery } from "./index-RjLphtac.js";
function useAnalyses() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["analyses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAnalyses();
    },
    enabled: !!actor && !isFetching
  });
}
function useAnalysis(id) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["analysis", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAnalysis(id);
    },
    enabled: !!actor && !isFetching && !!id
  });
}
function useCreateAnalysis() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      imageUrl,
      symptoms
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAnalysis(imageUrl, symptoms);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["analyses"] });
    }
  });
}
function useRunAnalysis() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async ({
      imageUrl,
      symptoms
    }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.runAnalysis(imageUrl, symptoms);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    }
  });
}
function useDeleteAnalysis() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteAnalysis(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["analyses"] });
    }
  });
}
export {
  useCreateAnalysis as a,
  useAnalyses as b,
  useDeleteAnalysis as c,
  useAnalysis as d,
  useRunAnalysis as u
};
