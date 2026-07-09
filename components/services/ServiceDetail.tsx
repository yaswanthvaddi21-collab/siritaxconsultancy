import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileText, PhoneCall, Wallet } from "lucide-react";
import type { Service } from "@/types";
import { serviceCategories } from "@/lib/content";
import { siteConfig } from "@/lib/config";
import { formatCurrency } from "@/lib/utils";
import { Badge, Button, Card, Container, GlowOrbs, Icon, Reveal } from "@/components/ui";

interface ServiceDetailProps {
  service: Service;
  related: readonly Service[];
}

/** Full detail layout for a single service. */
export function ServiceDetail({ service, related }: ServiceDetailProps) {
  const category = serviceCategories.find((c) => c.id === service.category);

  return (
    <article>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 pb-14 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <GlowOrbs />
        <Container size="wide">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-foreground-subtle">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/services" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-foreground-muted">{service.title}</li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <Reveal className="mb-5 flex items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200">
                  <Icon name={service.icon} size={26} />
                </span>
                {category ? <Badge tone="royal">{category.label}</Badge> : null}
                {service.popular ? <Badge tone="accent">Popular</Badge> : null}
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="text-display-lg text-white">{service.title}</h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg">
                  {service.description}
                </p>
              </Reveal>

              <Reveal delay={0.15} className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" trailingIcon={<ArrowRight size={18} aria-hidden />}>
                  Get started
                </Button>
                <Button
                  href={siteConfig.contact.phoneHref}
                  external
                  variant="outline"
                  leadingIcon={<PhoneCall size={18} aria-hidden />}
                >
                  Talk to an expert
                </Button>
              </Reveal>
            </div>

            {/* Quick facts card */}
            <Reveal delay={0.1}>
              <Card highlight className="p-6 sm:p-7">
                <p className="text-sm font-semibold text-white">Quick facts</p>
                <dl className="mt-4 space-y-4 text-sm">
                  {service.startingPrice ? (
                    <div className="flex items-center justify-between">
                      <dt className="flex items-center gap-2 text-foreground-muted">
                        <Wallet size={16} className="text-royal-300" aria-hidden />
                        Starting from
                      </dt>
                      <dd className="font-semibold text-white">
                        {formatCurrency(service.startingPrice)}
                      </dd>
                    </div>
                  ) : null}
                  {service.turnaround ? (
                    <div className="flex items-center justify-between">
                      <dt className="flex items-center gap-2 text-foreground-muted">
                        <Clock size={16} className="text-royal-300" aria-hidden />
                        Turnaround
                      </dt>
                      <dd className="text-right font-medium text-white">
                        {service.turnaround}
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex items-center justify-between">
                    <dt className="flex items-center gap-2 text-foreground-muted">
                      <FileText size={16} className="text-royal-300" aria-hidden />
                      Category
                    </dt>
                    <dd className="font-medium text-white">{category?.label}</dd>
                  </div>
                </dl>
                <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-foreground-subtle">
                  Prices are indicative and exclude applicable government fees.
                  You&apos;ll always receive a clear quote before we begin.
                </p>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Body */}
      <Container size="wide" className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <div className="flex flex-col gap-12">
            {/* Highlights */}
            <div>
              <h2 className="text-2xl font-semibold text-white">What&apos;s included</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-foreground-muted"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-400" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div>
              <h2 className="text-2xl font-semibold text-white">How it works</h2>
              <ol className="mt-6 space-y-4">
                {service.process.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-royal-400/30 bg-royal-500/10 text-sm font-semibold text-royal-200">
                      {index + 1}
                    </span>
                    <p className="pt-1.5 text-sm leading-relaxed text-foreground-muted">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Documents sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Card highlight className="p-6 sm:p-7">
              <h2 className="text-lg font-semibold text-white">Documents required</h2>
              <ul className="mt-5 space-y-3">
                {service.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-foreground-muted">
                    <FileText size={16} className="mt-0.5 shrink-0 text-royal-300" aria-hidden />
                    {doc}
                  </li>
                ))}
              </ul>
              <Button href="/contact" fullWidth className="mt-6">
                Start this service
              </Button>
            </Card>
          </aside>
        </div>

        {/* Related services */}
        {related.length > 0 ? (
          <div className="mt-16 border-t border-white/10 pt-12">
            <h2 className="text-2xl font-semibold text-white">Related services</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Card key={item.slug} interactive highlight className="group">
                  <Link
                    href={`/services/${item.slug}`}
                    className="flex h-full items-center gap-4 p-5 focus-visible:outline-none"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <div>
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-foreground-subtle">
                        {item.tagline}
                      </p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="ml-auto text-foreground-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden
                    />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </article>
  );
}
