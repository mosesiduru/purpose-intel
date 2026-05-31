import Image from "next/image";
import Link from "next/link";
import type { Guest } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { episodes } from "@/content/site";

export function GuestCard({ guest }: { guest: Guest }) {
  const appearances = episodes.filter((episode) => episode.guestId === guest.id);

  return (
    <article className="glass-panel rounded-lg p-5">
      <div className="flex items-start gap-4">
        <Image src={guest.avatar} alt="" width={72} height={72} className="size-[72px] rounded-lg object-cover" />
        <div>
          <h2 className="text-xl font-semibold">{guest.name}</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{guest.role}</p>
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{guest.bio}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {guest.expertise.map((item) => (
          <Badge key={item}>{item}</Badge>
        ))}
      </div>
      <div className="mt-5 text-sm">
        <p className="font-medium">{appearances.length} appearances</p>
        <div className="mt-2 space-y-2 text-muted-foreground">
          {appearances.slice(0, 2).map((episode) => (
            <Link key={episode.id} href={`/episodes/${episode.slug}`} className="block hover:text-foreground">
              {episode.title}
            </Link>
          ))}
        </div>
      </div>
      {guest.links.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {guest.links.map((link) => (
            <a key={link.title} href={link.url} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground">
              {link.title}
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
