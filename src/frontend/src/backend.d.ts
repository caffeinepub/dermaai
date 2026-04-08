import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AnalysisPublic {
    id: string;
    prediction: Prediction;
    owner: Principal;
    createdAt: bigint;
    imageUrl: string;
    symptoms: SymptomInput;
}
export interface SymptomInput {
    duration: string;
    pain: boolean;
    notes: string;
    itching: boolean;
    drySkin: boolean;
    redness: boolean;
    swelling: boolean;
    ageGroup: string;
}
export interface Prediction {
    explanation: string;
    careRecommendations: Array<string>;
    disease: string;
    causes: Array<string>;
    confidence: number;
}
export interface PermissionsRecord {
    dataUsageGranted: boolean;
    owner: Principal;
    cameraGranted: boolean;
    locationGranted: boolean;
}
export interface PermissionsInput {
    dataUsageGranted: boolean;
    cameraGranted: boolean;
    locationGranted: boolean;
}
export interface backendInterface {
    createAnalysis(imageUrl: string, symptoms: SymptomInput): Promise<AnalysisPublic>;
    deleteAnalysis(id: string): Promise<boolean>;
    getAnalysis(id: string): Promise<AnalysisPublic | null>;
    getPermissions(): Promise<PermissionsRecord | null>;
    listAnalyses(): Promise<Array<AnalysisPublic>>;
    runAnalysis(imageUrl: string, symptoms: SymptomInput): Promise<{
        __kind__: "ok";
        ok: Prediction;
    } | {
        __kind__: "err";
        err: string;
    }>;
    savePermissions(input: PermissionsInput): Promise<void>;
}
