import type { Metadata } from "next";
import { GuestCard } from "@/components/episodes/guest-card";
import { Badge } from "@/components/ui/badge";
import { guests } from "@/content/site";

export const metadata: Metadata = {
  title: "Guests",
  description: "Meet the Purpose Intel guest directory.",
};

export default function GuestsPage() {
  return (
    <>
      <section className="section-shell pb-6">
        <Badge>Guests</Badge>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">Researchers, coaches, and operators with grounded judgment.</h1>
      </section>
      <section className="section-shell pt-6">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {guests.map((guest) => (
            <GuestCard key={guest.id} guest={guest} />
          ))}
        </div>
      </section>
    </>
  );
}
