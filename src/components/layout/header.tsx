"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/episodes", label: "Episodes" },
  { href: "/topics", label: "Topics" },
  { href: "/guests", label: "Guests" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/membership", label: "Membership" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Purpose Intel home">
          <span className="grid size-9 place-items-center rounded-lg bg-white dark:bg-white">
            <Image src="/assets/brand/purposeintel_icon.svg" alt="" width={24} height={24} className="size-6" />
          </span>
          <span className="relative h-7 w-32 sm:w-40">
            <Image
              src="/assets/brand/purposeintel_wordmark_black_orange.svg"
              alt="Purpose Intel"
              width={160}
              height={35}
              className="h-full w-full object-contain object-left dark:hidden"
            />
            <Image
              src="/assets/brand/purposeintel_wordmark_white_orange.svg"
              alt="Purpose Intel"
              width={160}
              height={35}
              className="hidden h-full w-full object-contain object-left dark:block"
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  active && "bg-muted text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link className={cn(buttonVariants(), "hidden sm:inline-flex")} href="/episodes">
            Listen now
          </Link>
          <Button
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden"
            variant="outline"
            size="icon"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
