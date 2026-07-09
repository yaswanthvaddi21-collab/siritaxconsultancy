import { MapPin } from "lucide-react";
import { mapsEmbedUrl, mapsLinkUrl, siteConfig } from "@/lib/config";
import { Card } from "@/components/ui";

/**
 * Google Maps embed for the office location. Uses the keyless embed URL, so it
 * works out of the box; swap `mapsQuery` in the site config for the exact pin.
 */
export function MapEmbed() {
  return (
    <Card highlight className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <span className="flex items-center gap-2 text-sm font-medium text-white">
          <MapPin size={16} className="text-royal-300" aria-hidden />
          {siteConfig.address.city}, {siteConfig.address.state}
        </span>
        <a
          href={mapsLinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-royal-300 transition-colors hover:text-white"
        >
          Open in Maps
        </a>
      </div>
      <iframe
        title={`Map showing ${siteConfig.name} location`}
        src={mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full border-0 grayscale-[0.3] contrast-125"
        allowFullScreen
      />
    </Card>
  );
}
