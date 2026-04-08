import Types "types/skin-analysis";
import SkinAnalysisMixin "mixins/skin-analysis-api";
import Map "mo:core/Map";

actor {
  let analyses = Map.empty<Text, Types.Analysis>();
  let permissions = Map.empty<Principal, Types.PermissionsRecord>();
  let counter = [var 0 : Nat];

  include SkinAnalysisMixin(analyses, permissions, counter);
};
