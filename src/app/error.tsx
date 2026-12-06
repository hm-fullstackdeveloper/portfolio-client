"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Route error boundary — shown when a page fails to render at runtime.
 * The error is logged once (message + digest only, no user data) and the
 * visitor gets a way to recover instead of a blank screen.
 */
export default function RouteError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    const message = error instanceof Error ? error.message : String(error);
    const digest =
      error !== null && typeof error === "object" && "digest" in error
        ? String((error as { digest?: unknown }).digest)
        : "";
    console.error(`[error] Page render failed${digest ? ` (digest: ${digest})` : ""}: ${message}`);
  }, [error]);

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Error</p>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Something went wrong</h1>
      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
        An unexpected error occurred while loading this page. Try again, or email me directly at{" "}
        <a
          href={`mailto:${SITE.email}`}
          className="text-foreground underline underline-offset-4 transition-colors hover:text-primary"
        >
          {SITE.email}
        </a>
        .
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button type="button" size="lg" onClick={() => retry()}>
          Try again
        </Button>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "px-4")}
        >
          Go home
        </Link>
      </div>
    </section>
  );
}
