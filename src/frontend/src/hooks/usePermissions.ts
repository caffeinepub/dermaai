import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackendActor } from "../api/backend";
import type { PermissionsInput, PermissionsRecord } from "../types/index";

export function usePermissions() {
  const { actor, isFetching } = useBackendActor();

  return useQuery<PermissionsRecord | null>({
    queryKey: ["permissions"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPermissions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSavePermissions() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: PermissionsInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.savePermissions(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["permissions"] });
    },
  });
}
