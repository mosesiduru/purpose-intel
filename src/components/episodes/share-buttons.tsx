"use client";

import { Copy, ExternalLink, Mail, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/providers/toast-provider";

type ShareButtonsProps = {
  title: string;
  url: string;
  text?: string;
};

export function ShareButtons({ title, url, text }: ShareButtonsProps) {
  const { notify } = useToast();

  async function copyUrl() {
    await navigator.clipboard.writeText(url);
    notify({ title: "Link copied", tone: "success" });
  }

  async function nativeShare() {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return;
    }

    await copyUrl();
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={nativeShare}>
        <Share2 className="size-4" />
        Share
      </Button>
      <Button aria-label="Copy link" variant="outline" size="icon" onClick={copyUrl}>
        <Copy className="size-4" />
      </Button>
      <Button aria-label="Share by email" variant="outline" size="icon" onClick={() => window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`)}>
        <Mail className="size-4" />
      </Button>
      <Button
        aria-label="Share on LinkedIn"
        variant="outline"
        size="icon"
        onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer")}
      >
        <ExternalLink className="size-4" />
      </Button>
    </div>
  );
}
