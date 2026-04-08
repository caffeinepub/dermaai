import { a as useNavigate, b as useSavePermissions, r as reactExports, j as jsxRuntimeExports } from "./index-RjLphtac.js";
import { c as createLucideIcon, B as Button } from "./stethoscope-BlbuzaVO.js";
import { u as ue } from "./index-DQqIaJxu.js";
import { L as Layout } from "./Layout-GDqhFyCe.js";
import { S as ShieldCheck } from "./shield-check-BUAeo7jS.js";
import { a as Camera, C as CircleCheck } from "./circle-check-BqYd77AP.js";
import { M as MapPin } from "./map-pin--EmY3ipv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode);
const PERMISSIONS = [
  {
    key: "camera",
    icon: Camera,
    title: "Camera Access",
    reason: "Allows you to take photos of affected skin areas directly within the app for instant AI analysis.",
    impact: "If denied, you can still upload images from your gallery.",
    iconBg: "bg-primary/10",
    iconColor: "text-primary"
  },
  {
    key: "location",
    icon: MapPin,
    title: "Location Access (GPS)",
    reason: "Uses your location to find certified dermatologists near you and show directions.",
    impact: "If denied, the nearby doctor finder will be disabled.",
    iconBg: "bg-accent/20",
    iconColor: "text-accent-foreground"
  },
  {
    key: "dataUsage",
    icon: ShieldCheck,
    title: "Data Usage for AI Analysis",
    reason: "Your images and symptoms are processed by our AI model to generate a skin condition prediction.",
    impact: "If denied, AI analysis will not be available and the app cannot function.",
    iconBg: "bg-secondary/60",
    iconColor: "text-secondary-foreground"
  }
];
function PermissionsPage() {
  const navigate = useNavigate();
  const { mutateAsync: savePermissions, isPending } = useSavePermissions();
  const [perms, setPerms] = reactExports.useState({
    camera: true,
    location: true,
    dataUsage: true
  });
  const togglePerm = (key, value) => {
    setPerms((prev) => ({ ...prev, [key]: value }));
  };
  const handleContinue = async () => {
    try {
      await savePermissions({
        cameraGranted: perms.camera,
        locationGranted: perms.location,
        dataUsageGranted: perms.dataUsage
      });
      ue.success("Preferences saved");
      navigate({ to: "/dashboard" });
    } catch {
      ue.error("Failed to save preferences. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { noPadding: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] bg-background py-10 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-7 h-7 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-semibold text-foreground tracking-tight", children: "Privacy & Permissions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-medical-hint max-w-sm mx-auto", children: "DermaAI needs a few permissions to work. You can allow or deny each one — your choices are respected." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5",
        "data-ocid": "consent-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-5 h-5 text-primary flex-shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground leading-relaxed", children: [
            "Your image and symptom data will be used",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "only for AI-based analysis" }),
            ". Data will not be shared without your permission."
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "permission-cards", children: PERMISSIONS.map(
      ({
        key,
        icon: Icon,
        title,
        reason,
        impact,
        iconBg,
        iconColor
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-bordered flex flex-col gap-3",
          "data-ocid": `perm-card-${key}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-10 h-10 rounded-full ${iconBg} flex items-center justify-center flex-shrink-0`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${iconColor}` })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed mt-0.5", children: reason })
              ] })
            ] }),
            !perms[key] && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 px-3 py-2 rounded-lg bg-destructive/10 border border-destructive/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4 text-destructive flex-shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: impact })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => togglePerm(key, true),
                  className: `flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${perms[key] ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-card text-muted-foreground border-border hover:bg-muted/50"}`,
                  "aria-pressed": perms[key],
                  "data-ocid": `allow-${key}-btn`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
                    "Allow"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => togglePerm(key, false),
                  className: `flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${!perms[key] ? "bg-destructive/10 text-destructive border-destructive/30 shadow-sm" : "bg-card text-muted-foreground border-border hover:bg-muted/50"}`,
                  "aria-pressed": !perms[key],
                  "data-ocid": `deny-${key}-btn`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4" }),
                    "Deny"
                  ]
                }
              )
            ] })
          ]
        },
        key
      )
    ) }),
    (!perms.camera || !perms.location || !perms.dataUsage) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-5 h-5 text-destructive flex-shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-destructive space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Some features will be limited:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc list-inside space-y-0.5 text-xs", children: [
          !perms.camera && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Camera capture disabled — use file upload instead" }),
          !perms.location && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Nearby doctor finder will not be available" }),
          !perms.dataUsage && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "AI analysis requires data usage permission" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "w-full btn-lg",
          onClick: handleContinue,
          disabled: isPending,
          "data-ocid": "continue-permissions-btn",
          children: isPending ? "Saving…" : "Continue to Dashboard"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-3", children: "You can update your preferences at any time from Settings." })
    ] })
  ] }) }) });
}
export {
  PermissionsPage as default
};
