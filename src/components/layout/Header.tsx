"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, BookOpen, Menu } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Calculator", icon: Calculator },
  { href: "/learn", label: "Learn", icon: BookOpen },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavLinks = ({ inSheet = false }: { inSheet?: boolean }) => (
    <nav
      className={cn(
        "items-center space-x-4 lg:space-x-6",
        inSheet ? "flex flex-col space-x-0 space-y-4 pt-8" : "hidden md:flex"
      )}
    >
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setMobileMenuOpen(false)}
          className={cn(
            "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
            pathname === link.href
              ? "text-primary"
              : "text-muted-foreground",
            inSheet && "text-lg"
          )}
        >
          <link.icon className="h-5 w-5" />
          {link.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full px-4 md:px-8 flex h-16 items-center">
        <Link href="/" className="flex items-center space-x-2 mr-6">
          <Logo />
          <span className="font-bold font-headline">Zakat Calculator</span>
        </Link>
        <div className="flex-1 flex justify-end md:justify-start">
          <NavLinks />
        </div>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
               <SheetTitle className="sr-only">Menu</SheetTitle>
               <SheetDescription className="sr-only">Main navigation</SheetDescription>
               <div className="flex items-center space-x-2 mb-8">
                  <Logo />
                  <span className="font-bold font-headline">Zakat Calculator</span>
                </div>
              <NavLinks inSheet />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
