import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section-shell flex min-h-[60svh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold">That signal faded.</h1>
      <p className="mt-3 max-w-md text-muted-foreground">The page you are looking for is not in the Purpose Intel archive.</p>
      <Link className={`${buttonVariants()} mt-6`} href="/episodes">
        Browse episodes
      </Link>
    </section>
  );
}
