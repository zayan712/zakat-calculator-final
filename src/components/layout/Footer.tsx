import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="w-full px-4 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6" />
          <p className="text-sm font-bold">Zakat Calculator</p>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Zakat Calculator. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
