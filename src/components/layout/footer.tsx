import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/content/site";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/episodes", label: "Episodes" },
      { href: "/topics", label: "Topics and playlists" },
      { href: "/guests", label: "Guests" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/newsletter", label: "Newsletter" },
      { href: "/membership", label: "Membership" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Listen",
    links: siteConfig.platforms.map((platform) => ({ href: platform.href, label: platform.name })),
  },
  {
    title: "Social",
    links: siteConfig.socialLinks.map((link) => ({ href: link.href, label: link.name })),
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 pb-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_2fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label="Purpose Intel home">
            <span className="grid size-9 place-items-center rounded-lg bg-white">
              <Image src="/assets/brand/purposeintel_icon.svg" alt="" width={24} height={24} className="size-6" />
            </span>
            <span className="relative h-7 w-40">
              <Image
                src="/assets/brand/purposeintel_wordmark_black_orange.svg"
                alt={siteConfig.name}
                width={160}
                height={35}
                className="h-full w-full object-contain object-left dark:hidden"
              />
              <Image
                src="/assets/brand/purposeintel_wordmark_white_orange.svg"
                alt={siteConfig.name}
                width={160}
                height={35}
                className="hidden h-full w-full object-contain object-left dark:block"
              />
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">{siteConfig.tagline}</p>
          <p className="mt-6 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Purpose Intel. All rights reserved.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold">{column.title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
