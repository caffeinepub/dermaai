import { cn } from "@/lib/utils";
import { NavBar } from "./NavBar";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
  noPadding?: boolean;
}

export function Layout({
  children,
  className,
  fullWidth = false,
  noPadding = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar />
      <main
        className={cn(
          "flex-1 w-full",
          !noPadding && "py-6 px-4",
          !fullWidth && "max-w-5xl mx-auto",
          className,
        )}
      >
        {children}
      </main>
      <footer className="bg-card border-t border-border py-4 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
