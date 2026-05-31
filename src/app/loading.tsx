import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <section className="section-shell">
      <Skeleton className="h-8 w-32" />
      <Skeleton className="mt-5 h-16 max-w-3xl" />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
    </section>
  );
}
