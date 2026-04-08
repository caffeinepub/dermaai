import Types "../types/skin-analysis";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Principal "mo:core/Principal";

module {
  // Generate a deterministic mock prediction from symptoms
  public func generatePrediction(symptoms : Types.SymptomInput) : Types.Prediction {
    // Priority rules (highest priority first):
    // pain+redness                                  -> Skin Burn (80%)
    // itching+redness+swelling                      -> Impetigo (72%)
    // swelling+redness                              -> Psoriasis (78%)
    // redness+NOT itching+NOT pain+NOT swelling+NOT drySkin -> Melanoma (62%) / Rosacea (70%)
    // itching+drySkin+NOT redness                   -> Dermatitis (74%)
    // drySkin+itching                               -> Eczema (82%)
    // itching+redness+NOT swelling+NOT pain         -> Ringworm (73%)
    // itching+redness                               -> Skin Allergy (71%)
    // pain+swelling                                 -> Fungal Infection (75%)
    // pain+NOT itching+NOT redness+NOT swelling+NOT drySkin -> Warts (67%)
    // itching+swelling+NOT redness                  -> Hives (76%)
    // itching+swelling                              -> Body Acne (70%)
    // itching+NOT redness+NOT swelling+NOT pain+NOT drySkin -> Scabies (68%)
    // NOT itching+NOT pain+NOT redness+NOT swelling+drySkin -> Vitiligo (65%)
    // default                                       -> Acne (65%)
    if (symptoms.pain and symptoms.redness) {
      {
        disease = "Skin Burn";
        confidence = 0.80;
        explanation = "Your symptoms suggest a possible skin burn. Burns cause immediate pain and redness and require prompt attention.";
        causes = [
          "Heat or fire exposure",
          "Chemical contact",
          "Sun overexposure (sunburn)",
          "Electrical burns",
          "Friction burns",
        ];
        careRecommendations = [
          "Cool the burn with running cool water for 10-20 minutes",
          "Do not apply ice, butter, or toothpaste",
          "Cover with a clean non-stick dressing",
          "Take over-the-counter pain relief if needed",
          "Seek emergency care for large, deep, or chemical burns",
          "Avoid popping blisters",
        ];
      };
    } else if (symptoms.itching and symptoms.redness and symptoms.swelling and not symptoms.pain and not symptoms.drySkin) {
      {
        disease = "Impetigo";
        confidence = 0.72;
        explanation = "The combination of itching, redness, and swelling without pain is characteristic of impetigo — a highly contagious bacterial skin infection causing honey-colored crusting sores.";
        causes = [
          "Staphylococcus aureus or Streptococcus pyogenes bacterial infection",
          "Skin-to-skin contact with infected person",
          "Sharing contaminated towels, clothing, or utensils",
          "Breaks in skin from cuts, insect bites, or eczema",
          "Hot, humid environments favoring bacterial growth",
        ];
        careRecommendations = [
          "Apply prescribed antibiotic cream as directed",
          "Gently clean affected area with antiseptic soap",
          "Cover sores to prevent spreading",
          "Wash hands frequently",
          "See a doctor promptly — antibiotic treatment required",
        ];
      };
    } else if (symptoms.swelling and symptoms.redness) {
      {
        disease = "Psoriasis";
        confidence = 0.78;
        explanation = "Psoriasis is a chronic autoimmune condition that causes rapid skin cell build-up. It results in scaling on the skin surface with inflammation and redness. Swelling and redness are hallmark signs of an active psoriasis flare.";
        causes = [
          "Autoimmune system dysfunction",
          "Genetic predisposition",
          "Stress and emotional triggers",
          "Skin injuries or infections",
        ];
        careRecommendations = [
          "Keep skin moisturized with fragrance-free creams",
          "Avoid harsh soaps and hot showers",
          "Apply prescribed topical corticosteroids as directed",
          "Consult a dermatologist for phototherapy options",
        ];
      };
    } else if (symptoms.redness and not symptoms.itching and not symptoms.pain and not symptoms.swelling and not symptoms.drySkin) {
      {
        disease = "Melanoma";
        confidence = 0.62;
        explanation = "Isolated redness without other symptoms may indicate a suspicious skin lesion. Melanoma is a serious form of skin cancer requiring immediate medical evaluation.";
        causes = [
          "UV radiation damage from sun or tanning beds",
          "Genetic mutations in skin cells",
          "Fair skin, light eyes, many moles as risk factors",
          "Family history of melanoma",
          "History of severe sunburns",
        ];
        careRecommendations = [
          "URGENT: Seek medical evaluation immediately",
          "Do not delay — early detection is critical",
          "Apply SPF 50+ and avoid sun exposure",
          "Monitor using ABCDE criteria (Asymmetry, Border, Color, Diameter, Evolving)",
          "See a doctor immediately if any mole has changed",
        ];
      };
    } else if (symptoms.itching and symptoms.drySkin and not symptoms.redness and not symptoms.pain and not symptoms.swelling) {
      {
        disease = "Dermatitis";
        confidence = 0.74;
        explanation = "The combination of itching and dry skin without redness or swelling suggests contact or atopic dermatitis — skin inflammation triggered by irritants, allergens, or genetic factors.";
        causes = [
          "Contact with irritants (soaps, detergents, chemicals)",
          "Allergen exposure (metals, fragrances, latex, plants)",
          "Atopic predisposition with family history of eczema or asthma",
          "Dry environmental conditions reducing skin barrier function",
          "Stress triggering immune skin responses",
        ];
        careRecommendations = [
          "Moisturize immediately after bathing with thick, fragrance-free cream",
          "Identify and eliminate contact triggers",
          "Use mild, unscented soap and avoid hot showers",
          "Apply cool wet compresses to calm inflammation",
          "See a doctor if not improving with OTC hydrocortisone after 1 week",
        ];
      };
    } else if (symptoms.drySkin and symptoms.itching) {
      {
        disease = "Eczema";
        confidence = 0.82;
        explanation = "Eczema (atopic dermatitis) is an inflammatory skin condition characterized by intense itching and dry, cracked patches. Dry skin combined with itching strongly suggests eczema, especially in individuals with a history of allergies. Regular moisturizing and trigger avoidance are key to management.";
        causes = [
          "Genetic factors and family history of eczema or asthma",
          "Environmental allergens such as dust mites or pet dander",
          "Skin barrier dysfunction leading to moisture loss",
          "Irritants like detergents and synthetic fabrics",
        ];
        careRecommendations = [
          "Apply fragrance-free moisturizer immediately after bathing",
          "Use mild, hypoallergenic soaps and detergents",
          "Avoid scratching — use cool compresses to relieve itch",
          "Wear soft, breathable cotton clothing",
        ];
      };
    } else if (symptoms.itching and symptoms.redness and not symptoms.swelling and not symptoms.pain) {
      {
        disease = "Ringworm";
        confidence = 0.73;
        explanation = "The circular, itchy, red rash pattern along with the absence of swelling suggests ringworm (tinea corporis), a common fungal skin infection.";
        causes = [
          "Dermatophyte fungal infection (Tinea corporis)",
          "Direct skin contact with infected person or animal",
          "Contact with contaminated surfaces (gyms, pools, towels)",
          "Warm, moist skin environments",
          "Weakened immune system",
        ];
        careRecommendations = [
          "Apply antifungal cream twice daily for 2-4 weeks",
          "Keep affected area clean and dry",
          "Do not share personal items",
          "Wash hands after touching affected area",
          "See a doctor if no improvement in 2 weeks or scalp is affected",
        ];
      };
    } else if (symptoms.itching and symptoms.redness) {
      {
        disease = "Skin Allergy";
        confidence = 0.71;
        explanation = "A skin allergy (allergic contact dermatitis) occurs when the immune system reacts to a substance touching the skin. Itching and redness are the most common early signs of an allergic reaction. Identifying and avoiding the allergen is the primary treatment approach.";
        causes = [
          "Contact with allergens such as nickel, latex, or fragrances",
          "Reaction to cosmetics or skincare products",
          "Exposure to plants like poison ivy",
          "Food allergies manifesting as skin symptoms",
        ];
        careRecommendations = [
          "Identify and avoid the allergen or irritant",
          "Apply over-the-counter hydrocortisone cream to affected areas",
          "Take antihistamines to relieve itching",
          "Consult a dermatologist for patch testing if allergen is unknown",
        ];
      };
    } else if (symptoms.pain and symptoms.swelling) {
      {
        disease = "Fungal Infection";
        confidence = 0.75;
        explanation = "Fungal skin infections are caused by dermatophytes or yeasts that thrive in warm, moist environments. Pain and swelling can indicate a deeper fungal infection or secondary bacterial involvement. Prompt antifungal treatment is important to prevent spread.";
        causes = [
          "Exposure to fungi in public spaces like gyms or pools",
          "Excessive sweating or prolonged moisture on skin",
          "Weakened immune system",
          "Close contact with an infected person or animal",
        ];
        careRecommendations = [
          "Keep the affected area clean and dry",
          "Apply topical antifungal cream as directed",
          "Wear breathable, loose-fitting clothing",
          "Avoid sharing towels, clothing, or personal items",
        ];
      };
    } else if (symptoms.pain and not symptoms.itching and not symptoms.redness and not symptoms.swelling and not symptoms.drySkin) {
      {
        disease = "Warts";
        confidence = 0.67;
        explanation = "Pain without other inflammatory symptoms may indicate warts — viral skin growths caused by human papillomavirus (HPV) that can be painful, especially on pressure-bearing areas.";
        causes = [
          "Human papillomavirus (HPV) infection",
          "Direct contact with infected skin or surfaces",
          "Walking barefoot in public areas (plantar warts)",
          "Cuts or breaks in skin providing virus entry",
          "Weakened immune system reducing ability to fight HPV",
        ];
        careRecommendations = [
          "Apply over-the-counter salicylic acid daily after soaking",
          "File dead tissue gently before applying treatment",
          "Keep wart covered with bandage to prevent spreading",
          "Do not pick or scratch warts",
          "See a doctor if on face/genitals or not responding after 3 months",
        ];
      };
    } else if (symptoms.itching and symptoms.swelling and not symptoms.redness and not symptoms.pain and not symptoms.drySkin) {
      {
        disease = "Hives (Urticaria)";
        confidence = 0.76;
        explanation = "Itching accompanied by swelling without redness or pain is characteristic of hives (urticaria) — raised, itchy welts caused by an allergic or immune reaction releasing histamine.";
        causes = [
          "Allergic reaction to food (shellfish, nuts, eggs)",
          "Medication reaction (penicillin, aspirin, NSAIDs)",
          "Insect stings or bites",
          "Physical triggers: heat, cold, pressure, or exercise",
          "Viral infections or stress-induced histamine release",
        ];
        careRecommendations = [
          "Take antihistamine (cetirizine/loratadine) at first sign",
          "Apply cool damp compresses to relieve itching",
          "Avoid scratching and identify triggers",
          "EMERGENCY: seek immediate help if throat tightens or breathing is difficult",
          "See a doctor if hives persist for more than 6 weeks",
        ];
      };
    } else if (symptoms.itching and symptoms.swelling) {
      {
        disease = "Body Acne";
        confidence = 0.70;
        explanation = "Your symptoms indicate possible body acne — breakouts on the back, chest, or shoulders caused by clogged pores.";
        causes = [
          "Excess sweat and friction from clothing",
          "Hormonal fluctuations",
          "Clogged pores from oils and dead skin cells",
          "Use of heavy body lotions or oils",
          "Dietary factors (high glycemic foods)",
        ];
        careRecommendations = [
          "Shower immediately after sweating",
          "Use a salicylic acid or benzoyl peroxide body wash",
          "Wear loose, breathable cotton clothing",
          "Avoid touching or squeezing body breakouts",
          "Exfoliate gently 2-3 times per week",
          "Consult a dermatologist if breakouts are severe or persistent",
        ];
      };
    } else if (symptoms.itching and not symptoms.redness and not symptoms.swelling and not symptoms.pain and not symptoms.drySkin) {
      {
        disease = "Scabies";
        confidence = 0.68;
        explanation = "Intense itching without visible redness, swelling, or pain is a hallmark of scabies — a skin infestation caused by tiny mites that burrow under the skin.";
        causes = [
          "Sarcoptes scabiei mite infestation",
          "Prolonged skin-to-skin contact with infected person",
          "Sharing contaminated bedding or clothing",
          "Overcrowded living conditions",
          "Sexual contact with infected individual",
        ];
        careRecommendations = [
          "Prescription scabicide (permethrin cream) required — see a doctor",
          "Wash all clothing and bedding in hot water",
          "Treat all household members simultaneously",
          "Apply calamine lotion for itch relief after treatment",
          "Avoid close contact until treatment is complete",
        ];
      };
    } else if (symptoms.drySkin and not symptoms.itching and not symptoms.pain and not symptoms.redness and not symptoms.swelling) {
      {
        disease = "Vitiligo";
        confidence = 0.65;
        explanation = "The presence of dry skin without itching, pain, redness, or swelling may indicate vitiligo — a condition where skin loses pigment-producing cells.";
        causes = [
          "Autoimmune destruction of melanocytes (pigment cells)",
          "Genetic predisposition",
          "Oxidative stress on skin cells",
          "Nerve damage affecting melanocyte function",
          "Possible triggers: sunburn, emotional stress, skin trauma",
        ];
        careRecommendations = [
          "Apply broad-spectrum SPF 50+ sunscreen daily",
          "Use gentle, fragrance-free moisturizer",
          "Protect skin from sunburn",
          "Consult a dermatologist for treatment options",
          "Seek support for emotional wellbeing if needed",
        ];
      };
    } else if (symptoms.redness and not symptoms.itching and not symptoms.pain and not symptoms.swelling) {
      {
        disease = "Rosacea";
        confidence = 0.70;
        explanation = "Persistent facial redness without itching, pain, or swelling is a classic presentation of rosacea — a chronic inflammatory skin condition affecting the face.";
        causes = [
          "Abnormal facial blood vessel response",
          "Demodex mite overgrowth on skin",
          "Genetic predisposition",
          "Triggers: sun, heat, alcohol, spicy food, stress",
          "Immune system dysregulation",
        ];
        careRecommendations = [
          "Use gentle, fragrance-free cleanser and SPF 30+ sunscreen",
          "Identify and avoid personal triggers",
          "Avoid harsh products, alcohol-based toners",
          "See a dermatologist for prescription topical or oral treatments",
          "Keep a trigger diary to manage flares",
        ];
      };
    } else {
      {
        disease = "Acne";
        confidence = 0.65;
        explanation = "Acne is one of the most common skin conditions, occurring when hair follicles become clogged with oil and dead skin cells. It can range from mild blackheads to more severe cystic lesions. Consistent skincare routine and avoiding pore-clogging products are effective preventive measures.";
        causes = [
          "Excess sebum (oil) production",
          "Hormonal changes during puberty or menstrual cycle",
          "Bacterial overgrowth on skin surface",
          "Use of comedogenic (pore-clogging) cosmetics",
        ];
        careRecommendations = [
          "Wash face gently twice daily with a mild cleanser",
          "Avoid touching or picking at blemishes",
          "Use non-comedogenic skincare and makeup products",
          "Consider salicylic acid or benzoyl peroxide treatments",
        ];
      };
    };
  };

  // Create a new analysis record
  public func createAnalysis(
    id : Text,
    owner : Principal,
    imageUrl : Text,
    symptoms : Types.SymptomInput,
    prediction : Types.Prediction,
    createdAt : Int,
  ) : Types.Analysis {
    { id; owner; imageUrl; symptoms; prediction; createdAt };
  };

  // List all analyses for a given owner (sorted by createdAt descending)
  public func listForOwner(
    analyses : Map.Map<Text, Types.Analysis>,
    owner : Principal,
  ) : [Types.AnalysisPublic] {
    let owned = analyses.entries()
      |> _.filter(func((_, a) : (Text, Types.Analysis)) : Bool {
        Principal.equal(a.owner, owner)
      })
      |> _.map(func((_, a) : (Text, Types.Analysis)) : Types.Analysis { a })
      |> _.toArray();
    // Sort descending by createdAt
    owned.sort(func(a : Types.Analysis, b : Types.Analysis) : { #less; #equal; #greater } {
      Int.compare(b.createdAt, a.createdAt)
    });
  };

  // Get a single analysis by id, checking ownership
  public func getForOwner(
    analyses : Map.Map<Text, Types.Analysis>,
    id : Text,
    owner : Principal,
  ) : ?Types.AnalysisPublic {
    switch (analyses.get(id)) {
      case (?a) {
        if (Principal.equal(a.owner, owner)) { ?a } else { null };
      };
      case null { null };
    };
  };
};
