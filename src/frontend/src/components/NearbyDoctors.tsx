import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { NearbyDoctor } from "../types/index";

const MOCK_DOCTORS: NearbyDoctor[] = [
  {
    id: "dr-1",
    name: "Dr. Sarah Chen",
    specialty: "Dermatologist",
    distance: "0.8 mi",
    address: "142 Elmwood Medical Center, Suite 305",
    rating: 4.9,
    reviewCount: 214,
    lat: 37.785,
    lng: -122.405,
  },
  {
    id: "dr-2",
    name: "Dr. Marcus Rivera",
    specialty: "Dermatology & Aesthetics",
    distance: "1.4 mi",
    address: "890 Sunset Clinic, 2nd Floor",
    rating: 4.7,
    reviewCount: 189,
    lat: 37.782,
    lng: -122.411,
  },
  {
    id: "dr-3",
    name: "Dr. Priya Nair",
    specialty: "Clinical Dermatologist",
    distance: "2.1 mi",
    address: "55 Greenway Health Plaza, Room 12",
    rating: 4.8,
    reviewCount: 302,
    lat: 37.779,
    lng: -122.401,
  },
  {
    id: "dr-4",
    name: "Dr. James Okafor",
    specialty: "Pediatric & Adult Dermatology",
    distance: "2.8 mi",
    address: "221B Lakeview Medical, Floor 4",
    rating: 4.6,
    reviewCount: 157,
    lat: 37.791,
    lng: -122.398,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
      <Star className="w-3 h-3 fill-chart-3 text-chart-3" />
      <span className="font-medium text-foreground">{rating.toFixed(1)}</span>
    </span>
  );
}

function DoctorCard({ doctor }: { doctor: NearbyDoctor }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${doctor.name} ${doctor.specialty} ${doctor.address}`,
  )}`;

  return (
    <div
      className="card-bordered p-4 flex items-start gap-3"
      data-ocid={`doctor-card-${doctor.id}`}
    >
      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
        <span className="text-primary font-bold text-sm">
          {doctor.name
            .split(" ")
            .map((n) => n[0])
            .slice(1, 3)
            .join("")}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-sm text-foreground truncate">
          {doctor.name}
        </p>
        <p className="text-xs text-muted-foreground mb-1">{doctor.specialty}</p>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <StarRating rating={doctor.rating} />
          <span className="text-xs text-muted-foreground">
            ({doctor.reviewCount})
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-0.5">
            <Navigation className="w-3 h-3" /> {doctor.distance}
          </span>
        </div>
        <p className="text-xs text-muted-foreground flex items-start gap-1 mb-3">
          <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
          <span>{doctor.address}</span>
        </p>
        <Button
          variant="outline"
          size="sm"
          className="text-xs h-8"
          onClick={() => window.open(mapsUrl, "_blank", "noopener,noreferrer")}
          data-ocid={`get-directions-${doctor.id}`}
        >
          <Navigation className="w-3 h-3 mr-1.5" /> Get Directions
        </Button>
      </div>
    </div>
  );
}

export function NearbyDoctors() {
  const [locationStatus, setLocationStatus] = useState<
    "idle" | "requesting" | "granted" | "denied"
  >("idle");

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus("denied");
      return;
    }
    setLocationStatus("requesting");
    navigator.geolocation.getCurrentPosition(
      () => setLocationStatus("granted"),
      () => setLocationStatus("denied"),
      { timeout: 5000 },
    );
  }, []);

  if (locationStatus === "denied") {
    return (
      <div
        className="rounded-xl border border-border bg-muted/30 p-5 text-center"
        data-ocid="location-denied-msg"
      >
        <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
        <p className="text-sm font-medium text-foreground">
          Location Access Required
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Enable location in your device settings or browser permissions to see
          nearby dermatologists.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-3">
        {locationStatus === "requesting" || locationStatus === "idle"
          ? Array.from({ length: 3 }, (_, i) => i).map((i) => (
              <div
                key={`skeleton-${i}`}
                className="card-bordered p-4 animate-pulse flex gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-muted flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-muted rounded w-2/3" />
                  <div className="h-2 bg-muted rounded w-1/2" />
                  <div className="h-2 bg-muted rounded w-3/4" />
                </div>
              </div>
            ))
          : MOCK_DOCTORS.map((doc) => <DoctorCard key={doc.id} doctor={doc} />)}
      </div>
      <p className="text-xs text-muted-foreground mt-3 text-center">
        Showing nearest verified dermatologists · Tap for directions
      </p>
    </div>
  );
}
