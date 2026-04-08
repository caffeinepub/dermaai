import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Heart,
  Leaf,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import type { Prediction } from "../types/index";
import { ConfidenceMeter } from "./ConfidenceMeter";

interface CareCard {
  icon: React.ReactNode;
  title: string;
  items: string[];
}

const CARE_DATA: Record<string, CareCard[]> = {
  Eczema: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Moisturize immediately after bathing",
        "Use fragrance-free products",
        "Avoid harsh soaps and detergents",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Wear breathable, loose cotton clothing",
        "Manage stress with relaxation techniques",
        "Keep bedroom cool and use hypoallergenic bedding",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Symptoms worsen or spread rapidly",
        "Skin becomes infected (oozing, crusting)",
        "Over-the-counter treatments don't help in 2 weeks",
      ],
    },
  ],
  Acne: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Cleanse twice daily with a gentle cleanser",
        "Use non-comedogenic moisturizer and sunscreen",
        "Avoid touching or picking at blemishes",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Stay hydrated; eat a balanced diet",
        "Change pillowcases frequently",
        "Remove makeup before sleeping",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Acne is severe or cystic",
        "Significant scarring is developing",
        "No improvement after 8 weeks of treatment",
      ],
    },
  ],
  "Skin Burn": [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "First Aid Steps",
      items: [
        "Cool with running water 10–20 min",
        "Do not apply ice or butter",
        "Cover with a clean non-stick dressing",
        "Take OTC pain relief if needed",
        "Avoid popping any blisters",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle Tips",
      items: [
        "Stay hydrated to support skin healing",
        "Protect the area from sun exposure",
        "Wear loose, breathable clothing over burns",
        "Eat vitamin C and zinc rich foods for skin repair",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Burn covers a large area of the body",
        "Burn appears deep, white, or leathery",
        "Caused by chemicals, electricity, or severe heat",
        "Signs of infection: pus, increasing pain, or fever",
        "Located on face, hands, feet, or genitals",
      ],
    },
  ],
  "Body Acne": [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Routine",
      items: [
        "Use salicylic acid or benzoyl peroxide body wash",
        "Shower immediately after sweating or exercising",
        "Exfoliate gently 2–3 times per week",
        "Apply non-comedogenic moisturizer after showering",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle Tips",
      items: [
        "Wear loose, breathable cotton clothing",
        "Change bed sheets and pillowcases frequently",
        "Avoid heavy body lotions or oils on acne-prone areas",
        "Reduce high-glycemic foods (white bread, sugar) in your diet",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Breakouts are widespread across back or chest",
        "Over-the-counter treatments aren't working after 6–8 weeks",
        "Acne is causing scarring or dark spots",
        "You experience hormonal changes alongside breakouts",
      ],
    },
  ],
  Ringworm: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Apply antifungal cream (clotrimazole/terbinafine) twice daily",
        "Keep the affected area clean and completely dry",
        "Do not share towels, clothing, or personal items",
        "Wash hands thoroughly after touching affected area",
        "Wear loose, breathable clothing",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Avoid close contact with infected people or animals",
        "Change and wash socks/underwear daily",
        "Shower after gym or sports activities",
        "Disinfect shared surfaces like gym equipment",
        "Boost immunity with balanced diet and sleep",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Rash has not improved after 2 weeks of treatment",
        "Rash is spreading or new patches appear",
        "Scalp, nails, or beard area is affected",
        "You have diabetes or a weakened immune system",
        "The rash is very inflamed or has pus",
      ],
    },
  ],
  Vitiligo: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Apply broad-spectrum SPF 50+ sunscreen daily on all patches",
        "Use gentle, fragrance-free moisturizer to prevent dryness",
        "Avoid tanning — white patches cannot produce protective melanin",
        "Consider cosmetic camouflage products for visible areas",
        "Protect affected skin from sunburn and trauma",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Manage stress through yoga, meditation, or counseling",
        "Eat a diet rich in antioxidants (berries, leafy greens)",
        "Avoid harsh chemicals or abrasive scrubs on skin",
        "Connect with support groups for emotional wellbeing",
        "Wear UV-protective clothing when outdoors",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Patches are spreading rapidly across the body",
        "Patches appear on face, hands, or genitals",
        "You notice changes in hair color (eyebrows, eyelashes)",
        "You experience emotional distress or depression",
        "You want to explore medical treatments (topical/laser therapy)",
      ],
    },
  ],
  Melanoma: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "URGENT: Do not delay — seek medical evaluation immediately",
        "Apply SPF 50+ sunscreen and avoid direct sun exposure",
        "Do not scratch, pick, or irritate the suspicious area",
        "Monitor the mole using ABCDE: Asymmetry, Border, Color, Diameter, Evolving",
        "Take clear photos to track any changes over time",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Avoid sunbeds and tanning booths entirely",
        "Wear protective clothing, wide-brim hats, and UV sunglasses",
        "Perform monthly skin self-exams in good lighting",
        "Inform family members — melanoma has genetic risk factors",
        "Schedule annual skin checks with a dermatologist",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "ANY mole that is asymmetric or has an irregular border",
        "A mole with multiple shades of brown, black, red, or blue",
        "A growth larger than 6mm or growing rapidly",
        "A mole that bleeds, itches, or has changed recently",
        "IMMEDIATELY if you notice any of the above — early detection saves lives",
      ],
    },
  ],
  Impetigo: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Gently clean the affected area with mild antiseptic soap and water",
        "Apply prescribed antibiotic cream (mupirocin) as directed",
        "Cover sores loosely with non-stick bandage to prevent spread",
        "Do not pick or scratch the honey-colored crusts",
        "Wash hands frequently and keep nails short",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Keep the infected person's towels and clothing separate",
        "Wash all linens in hot water and dry thoroughly",
        "Keep children home from school until no longer contagious (48h after treatment)",
        "Avoid sharing utensils, towels, or razors",
        "Treat any cuts or insect bites promptly to prevent entry",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Sores are spreading rapidly or not improving after 3 days",
        "Fever or swollen lymph nodes develop",
        "Sores appear near the eyes or mouth",
        "You suspect the infection has spread deeper (cellulitis)",
        "Child has not improved with over-the-counter treatment",
      ],
    },
  ],
  Scabies: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Apply prescribed scabicide (permethrin 5% cream) from neck to toes overnight",
        "Leave cream on for 8–14 hours, then wash off thoroughly",
        "Trim fingernails to prevent spreading mites through scratching",
        "Apply soothing calamine lotion for itch relief after treatment",
        "Repeat treatment after 1 week if recommended by doctor",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Wash ALL clothing, bedding, and towels in hot water (60°C+)",
        "Dry clean or seal non-washable items in plastic bag for 72 hours",
        "Treat ALL household members and close contacts simultaneously",
        "Vacuum carpets and upholstered furniture thoroughly",
        "Avoid close skin-to-skin contact until treatment is complete",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "You suspect scabies — prescription treatment is required",
        "Itching does not improve after 4 weeks of treatment",
        "New burrow tracks or rash areas appear after treatment",
        "Signs of skin infection (pus, warmth, swelling) develop",
        "Other household members develop similar symptoms",
      ],
    },
  ],
  Rosacea: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Use a gentle, non-foaming cleanser and lukewarm water only",
        "Apply broad-spectrum SPF 30+ sunscreen every morning",
        "Choose fragrance-free, non-comedogenic moisturizer",
        "Use green-tinted primer or color-correcting products to reduce redness appearance",
        "Avoid harsh exfoliants, alcohol-based toners, and astringents",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Identify and strictly avoid personal triggers (sun, heat, alcohol, spicy food, stress)",
        "Keep a trigger diary to track flare-up patterns",
        "Exercise in cool environments and use fans to stay cool",
        "Limit alcohol consumption and drink plenty of water",
        "Practice stress reduction techniques daily (deep breathing, yoga)",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "You develop acne-like pustules or pimples on cheeks/nose",
        "Your eyes feel gritty, dry, or irritated (ocular rosacea)",
        "Skin thickens or nose becomes enlarged (rhinophyma)",
        "Symptoms are not controlled with skincare alone",
        "You want prescription topical or oral medications",
      ],
    },
  ],
  Dermatitis: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Moisturize skin immediately after bathing while still slightly damp",
        "Use thick, fragrance-free creams or ointments (not lotions)",
        "Apply cool, wet compresses to calm inflamed, itching skin",
        "Use mild, unscented soap and avoid hot showers",
        "Wear soft, breathable cotton fabrics next to skin",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Identify and eliminate contact triggers (metals, soaps, plants, latex, foods)",
        "Keep nails short and clean to minimize skin damage from scratching",
        "Manage stress with mindfulness, exercise, or therapy",
        "Humidify indoor air during dry seasons",
        "Avoid sudden temperature changes that can trigger flares",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Severe itching is disrupting your sleep or daily activities",
        "Skin is cracking, bleeding, or showing signs of infection",
        "Rash covers large areas of your body",
        "OTC hydrocortisone cream has not helped after 1 week",
        "You need prescription topical steroids or immunomodulators",
      ],
    },
  ],
  Warts: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Apply over-the-counter salicylic acid gel or patch daily after soaking",
        "File down dead tissue gently with an emery board before applying treatment",
        "Keep the wart covered with a bandage to avoid spreading",
        "Do not pick, cut, or bite warts — this spreads the virus",
        "Keep feet clean and dry to treat plantar warts",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Avoid walking barefoot in public pools, gyms, and locker rooms",
        "Do not share shoes, socks, or nail files with others",
        "Keep hands clean and moisturized to prevent skin breaks",
        "Boost your immune system with a healthy diet and regular sleep",
        "Change shoes and socks daily; use antifungal powder if prone to plantar warts",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Wart is on your face, genitals, or under fingernails",
        "Plantar wart is causing significant pain when walking",
        "Wart has not responded to 3 months of OTC treatment",
        "Multiple or rapidly spreading warts develop",
        "You are immunocompromised or have diabetes",
      ],
    },
  ],
  "Hives (Urticaria)": [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Take an over-the-counter antihistamine (cetirizine/loratadine) at first sign",
        "Apply cool, damp compresses to relieve itching and reduce welts",
        "Wear loose, soft, breathable clothing to avoid skin irritation",
        "Avoid scratching — it worsens swelling and can damage skin",
        "Take a cool (not hot) bath with colloidal oatmeal or baking soda",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Keep a detailed diary of foods, medications, and activities to identify triggers",
        "Avoid common triggers: shellfish, nuts, eggs, penicillin, aspirin, NSAIDs",
        "Manage stress actively — stress is a common hives trigger",
        "Stay cool — heat and exercise can trigger hives flares",
        "Read ingredient labels carefully when trying new foods or products",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "EMERGENCY: throat tightness, difficulty swallowing, or breathing problems",
        "Hives are accompanied by severe dizziness or fainting",
        "Hives persist for more than 6 weeks (chronic urticaria)",
        "Fever, joint pain, or swollen lymph nodes accompany the hives",
        "Hives are not responding to antihistamines after 48 hours",
      ],
    },
  ],
  default: [
    {
      icon: <Leaf className="w-4 h-4 text-accent-foreground" />,
      title: "Skincare Tips",
      items: [
        "Keep the area clean and dry",
        "Use gentle, fragrance-free cleansers",
        "Apply a soothing moisturizer regularly",
      ],
    },
    {
      icon: <Heart className="w-4 h-4 text-primary" />,
      title: "Lifestyle",
      items: [
        "Avoid scratching or rubbing the area",
        "Maintain a healthy diet and hydration",
        "Reduce stress through regular exercise",
      ],
    },
    {
      icon: <Stethoscope className="w-4 h-4 text-destructive/70" />,
      title: "See a Doctor If…",
      items: [
        "Symptoms persist beyond 2 weeks",
        "Condition spreads or worsens rapidly",
        "You experience fever or feel unwell",
      ],
    },
  ],
};

interface ResultsCardProps {
  prediction: Prediction;
  imageUrl?: string;
  symptoms?: string[];
}

export function ResultsCard({
  prediction,
  imageUrl,
  symptoms = [],
}: ResultsCardProps) {
  const { disease, confidence, explanation, causes } = prediction;
  const careCards =
    CARE_DATA[disease as keyof typeof CARE_DATA] ?? CARE_DATA.default;

  const causesArray: string[] = Array.isArray(causes)
    ? (causes as string[])
    : typeof causes === "string"
      ? [causes as string]
      : [];

  return (
    <div className="space-y-5">
      {/* AI Disclaimer */}
      <div className="flex gap-3 rounded-xl border border-destructive/25 bg-destructive/5 p-4">
        <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
        <p className="text-sm text-foreground leading-relaxed">
          <span className="font-semibold">Important: </span>
          This result is generated by an AI system and may not always be
          accurate. It should not replace professional medical diagnosis. Please
          consult a certified dermatologist for confirmation.
        </p>
      </div>

      {/* Disease prediction card */}
      <div className="card-bordered">
        <div className="flex items-start gap-4 mb-4">
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Analyzed skin area"
              className="w-20 h-20 rounded-xl object-cover border border-border flex-shrink-0"
            />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <Badge variant="secondary" className="text-xs">
                AI Prediction
              </Badge>
            </div>
            <h2 className="text-xl font-bold font-display text-foreground leading-tight">
              {disease}
            </h2>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {explanation}
            </p>
          </div>
        </div>

        <ConfidenceMeter confidence={confidence} />

        {causesArray.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-primary" /> Possible Causes
            </p>
            <ul className="space-y-1.5">
              {causesArray.map((cause) => (
                <li
                  key={cause}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Stated symptoms */}
      {symptoms.length > 0 && (
        <div className="card-bordered">
          <p className="text-sm font-medium text-foreground mb-3 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary" /> Your Stated Symptoms
          </p>
          <div className="flex flex-wrap gap-2">
            {symptoms.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground border border-border"
              >
                <CheckCircle2 className="w-3 h-3" />
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Care recommendations */}
      <div>
        <h3 className="section-header mb-3 flex items-center gap-2 text-lg">
          <ShieldAlert className="w-5 h-5 text-primary" /> Treatment &amp; Care
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {careCards.map((card) => (
            <div key={card.title} className="card-bordered p-4">
              <div className="flex items-center gap-2 mb-3">
                {card.icon}
                <span className="text-sm font-semibold text-foreground">
                  {card.title}
                </span>
              </div>
              <ul className="space-y-2">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Email report placeholder */}
      <div className="card-bordered">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-sm font-medium text-foreground">
              Email Health Report
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Get a personalized report sent to your inbox
            </p>
          </div>
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              disabled
              className="opacity-50 cursor-not-allowed"
              data-ocid="email-report-btn"
              title="Email reports coming soon"
            >
              Send to Email
            </Button>
            <span className="absolute -top-2 -right-2 text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full border border-border">
              Soon
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
