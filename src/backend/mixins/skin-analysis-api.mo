import Types "../types/skin-analysis";
import SkinAnalysisLib "../lib/skin-analysis";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";

mixin (
  analyses : Map.Map<Text, Types.Analysis>,
  permissions : Map.Map<Principal, Types.PermissionsRecord>,
  counter : [var Nat],
) {
  // Generate a UUID-like ID from timestamp + counter
  private func generateId() : Text {
    let now = Time.now();
    let count = counter[0];
    counter[0] := count + 1;
    now.toText() # "-" # count.toText()
  };

  // --- Skin Analysis CRUD ---

  /// Create a new skin analysis for the caller, running deterministic AI prediction.
  public shared ({ caller }) func createAnalysis(
    imageUrl : Text,
    symptoms : Types.SymptomInput,
  ) : async Types.AnalysisPublic {
    let id = generateId();
    let prediction = SkinAnalysisLib.generatePrediction(symptoms);
    let now = Time.now();
    let analysis = SkinAnalysisLib.createAnalysis(id, caller, imageUrl, symptoms, prediction, now);
    analyses.add(id, analysis);
    analysis;
  };

  /// Retrieve a single analysis by id (caller must be owner).
  public shared query ({ caller }) func getAnalysis(id : Text) : async ?Types.AnalysisPublic {
    SkinAnalysisLib.getForOwner(analyses, id, caller);
  };

  /// List all analyses for the caller.
  public shared query ({ caller }) func listAnalyses() : async [Types.AnalysisPublic] {
    SkinAnalysisLib.listForOwner(analyses, caller);
  };

  /// Delete an analysis by id (caller must be owner).
  public shared ({ caller }) func deleteAnalysis(id : Text) : async Bool {
    switch (SkinAnalysisLib.getForOwner(analyses, id, caller)) {
      case (?_) {
        analyses.remove(id);
        true;
      };
      case null { false };
    };
  };

  // --- AI Analysis ---

  /// Run deterministic mock AI prediction on provided image URL and symptoms.
  public shared ({ caller }) func runAnalysis(
    imageUrl : Text,
    symptoms : Types.SymptomInput,
  ) : async { #ok : Types.Prediction; #err : Text } {
    let prediction = SkinAnalysisLib.generatePrediction(symptoms);
    #ok(prediction);
  };

  // --- User Permissions ---

  /// Save the caller's consent/permission state.
  public shared ({ caller }) func savePermissions(input : Types.PermissionsInput) : async () {
    let record : Types.PermissionsRecord = {
      owner = caller;
      cameraGranted = input.cameraGranted;
      locationGranted = input.locationGranted;
      dataUsageGranted = input.dataUsageGranted;
    };
    permissions.add(caller, record);
  };

  /// Retrieve the caller's consent/permission state.
  public shared query ({ caller }) func getPermissions() : async ?Types.PermissionsRecord {
    permissions.get(caller);
  };
};
