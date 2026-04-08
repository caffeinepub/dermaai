export type {
  AnalysisPublic,
  SymptomInput,
  Prediction,
  PermissionsRecord,
  PermissionsInput,
} from "../backend.d.ts";

export interface NearbyDoctor {
  id: string;
  name: string;
  specialty: string;
  distance: string;
  address: string;
  rating: number;
  reviewCount: number;
  lat: number;
  lng: number;
}

export interface AnalysisSummary {
  id: string;
  disease: string;
  confidence: number;
  createdAt: bigint;
  imageUrl: string;
}
