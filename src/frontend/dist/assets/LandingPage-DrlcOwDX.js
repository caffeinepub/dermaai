import { j as jsxRuntimeExports, c as cn, u as useAuth } from "./index-RjLphtac.js";
import { B as Badge } from "./badge-BUv_AUVa.js";
import { c as createLucideIcon, S as Stethoscope, B as Button } from "./stethoscope-BlbuzaVO.js";
import { S as ShieldCheck } from "./shield-check-BUAeo7jS.js";
import { C as CircleCheck, a as Camera } from "./circle-check-BqYd77AP.js";
import { M as MapPin } from "./map-pin--EmY3ipv.js";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r"
    }
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
];
const Brain = createLucideIcon("brain", __iconNode);
const FEATURES = [
  {
    icon: Camera,
    title: "Camera Analysis",
    description: "Capture or upload a photo of your skin and let AI do the rest. No equipment needed.",
    color: "text-primary",
    bg: "bg-secondary"
  },
  {
    icon: Brain,
    title: "AI Prediction",
    description: "Advanced AI identifies potential conditions like eczema, acne, and psoriasis with confidence scores.",
    color: "text-accent-foreground",
    bg: "bg-accent/40"
  },
  {
    icon: MapPin,
    title: "Doctor Finder",
    description: "Find certified dermatologists near you with ratings, distances, and direct map directions.",
    color: "text-primary",
    bg: "bg-secondary"
  }
];
const TRUST_POINTS = [
  "Analyzed from 120,000+ medical images",
  "Secure & private — your data stays yours",
  "Instant results, no waiting"
];
function LandingPage() {
  const { login, isLoading } = useAuth();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border sticky top-0 z-50 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-secondary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-4 h-4 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-base tracking-tight", children: "DermaAI" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "sm",
          variant: "outline",
          onClick: login,
          disabled: isLoading,
          "data-ocid": "header-login-btn",
          className: "text-sm",
          children: isLoading ? "Loading…" : "Sign In"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "flex-1 flex flex-col items-center justify-center px-4 pt-14 pb-10 text-center bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "mb-6 gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-accent/40 text-accent-foreground border-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3 h-3" }),
              "AI-Powered Skin Health Assistant"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight mb-5", children: [
          "Your personal ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "AI dermatology" }),
          " ",
          "assistant"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-xl mx-auto", children: "Snap a photo of your skin, describe your symptoms, and get instant AI-powered insights — then find a dermatologist near you." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-10", children: TRUST_POINTS.map((pt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-center gap-1.5 text-sm text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-accent-foreground flex-shrink-0" }),
              pt
            ]
          },
          pt
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "btn-lg w-full sm:w-auto rounded-2xl shadow-md",
            onClick: login,
            disabled: isLoading,
            "data-ocid": "hero-login-btn",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
              "Loading…"
            ] }) : "Get Started — It's Free"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs text-muted-foreground", children: "Secure login via Internet Identity · No email required" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 w-full max-w-sm mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-3xl overflow-hidden bg-secondary/50 shadow-lg border border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/dermaai-hero.dim_600x500.png",
            alt: "DermaAI skin analysis interface",
            className: "w-full h-auto object-cover",
            loading: "eager"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-xl p-3 border border-border shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: "AI Analysis Confidence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-accent-foreground", children: "94%" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "confidence-meter", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "confidence-fill", style: { width: "94%" } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5", children: "Eczema (Atopic Dermatitis) detected" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-t border-border px-4 py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-header text-center mb-2", children: "How DermaAI works" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-center text-sm mb-10", children: "Three simple steps to understand your skin health" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5", children: FEATURES.map(({ icon: Icon, title, description, color, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "border border-border shadow-sm hover:shadow-md transition-smooth",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-11 h-11 rounded-xl ${bg} flex items-center justify-center`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${color}` })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-medical-hint", children: description })
          ] })
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background px-4 py-10 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/60 border border-primary/20 rounded-2xl p-5 flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-primary flex-shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1", children: "AI Disclaimer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Results generated by DermaAI are for informational purposes only and may not always be accurate. This tool does not replace professional medical diagnosis. Always consult a certified dermatologist for confirmation." })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Ready to check your skin?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Join thousands using DermaAI to stay on top of their skin health." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "btn-lg w-full sm:w-auto rounded-2xl",
          onClick: login,
          disabled: isLoading,
          "data-ocid": "cta-login-btn",
          children: "Start Free Analysis"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card border-t border-border py-5 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " DermaAI. Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : ""
          )}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-primary hover:underline",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] });
}
export {
  LandingPage as default
};
