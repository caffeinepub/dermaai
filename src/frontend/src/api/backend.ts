import { useActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { SymptomInput, PermissionsInput } from "../types/index";

export function useBackendActor() {
  return useActor(createActor);
}

export type { SymptomInput, PermissionsInput };
