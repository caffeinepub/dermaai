module {
  // Symptom input from user
  public type SymptomInput = {
    itching : Bool;
    pain : Bool;
    redness : Bool;
    swelling : Bool;
    drySkin : Bool;
    duration : Text;
    ageGroup : Text;
    notes : Text;
  };

  // AI prediction result
  public type Prediction = {
    disease : Text;
    confidence : Float;
    explanation : Text;
    causes : [Text];
    careRecommendations : [Text];
  };

  // Stored analysis record (internal — uses shared-safe types)
  public type Analysis = {
    id : Text;
    owner : Principal;
    imageUrl : Text;
    symptoms : SymptomInput;
    prediction : Prediction;
    createdAt : Int;
  };

  // Public-facing analysis (same shape, already fully shared)
  public type AnalysisPublic = Analysis;

  // User permissions / consent record
  public type PermissionsRecord = {
    owner : Principal;
    cameraGranted : Bool;
    locationGranted : Bool;
    dataUsageGranted : Bool;
  };

  // Input for saving permissions
  public type PermissionsInput = {
    cameraGranted : Bool;
    locationGranted : Bool;
    dataUsageGranted : Bool;
  };
};
