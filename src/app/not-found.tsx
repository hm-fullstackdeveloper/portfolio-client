import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** 404 page for unknown routes. */
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">404</p>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Page not found</h1>
      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className={cn(buttonVariants({ variant: "default", size: "lg" }), "mt-2 px-6")}
      >
        Back to home
      </Link>
    </section>
  );
}
