"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section-shell flex min-h-[60svh] flex-col items-center justify-center text-center">
      <p className="eyebrow">Error</p>
      <h1 className="mt-4 text-4xl font-semibold">Something interrupted the signal.</h1>
      <p className="mt-3 max-w-md text-muted-foreground">{error.message || "Try again in a moment."}</p>
      <Button className="mt-6" onClick={reset}>
        Try again
      </Button>
    </section>
  );
}
