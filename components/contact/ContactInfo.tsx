import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { formattedAddress, mapsLinkUrl, siteConfig } from "@/lib/config";
import { Card } from "@/components/ui";

const channels = [
  {
    label: "Call us",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
    Icon: Phone,
    external: false,
  },
  {
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "WhatsApp",
    value: "Chat with us",
    href: siteConfig.contact.whatsappHref,
    Icon: MessageCircle,
    external: true,
  },
  {
    label: "Visit us",
    value: formattedAddress,
    href: mapsLinkUrl,
    Icon: MapPin,
    external: true,
  },
];

const hours = [
  { day: "Monday – Friday", time: siteConfig.hours.weekdays },
  { day: "Saturday", time: siteConfig.hours.saturday },
  { day: "Sunday", time: siteConfig.hours.sunday },
];

/** Business contact channels + office hours. */
export function ContactInfo() {
  return (
    <div className="flex flex-col gap-5">
      <Card highlight className="p-6 sm:p-7">
        <h2 className="text-lg font-semibold text-white">Get in touch</h2>
        <ul className="mt-5 flex flex-col gap-4">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200 transition-colors group-hover:bg-royal-500/20 group-hover:text-white">
                  <Icon size={18} aria-hidden />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-foreground-subtle">
                    {label}
                  </span>
                  <span className="text-sm font-medium text-white transition-colors group-hover:text-royal-200">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Card>

      <Card highlight className="p-6 sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          <Clock size={18} className="text-royal-300" aria-hidden />
          Office hours
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {hours.map(({ day, time }) => (
            <li
              key={day}
              className="flex items-center justify-between border-b border-white/5 pb-3 text-sm last:border-0 last:pb-0"
            >
              <span className="text-foreground-muted">{day}</span>
              <span className="font-medium text-white">{time}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
