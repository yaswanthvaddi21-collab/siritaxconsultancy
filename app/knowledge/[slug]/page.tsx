import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock, User } from "lucide-react";
import { createMetadata } from "@/lib/config";
import { articles, getAllArticleSlugs, getArticleBySlug } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBanner } from "@/components/shared";
import { Badge, Card, Container, GlowOrbs, Icon } from "@/components/ui";
import { ArticleCard } from "@/components/knowledge";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return createMetadata({ title: "Article not found", path: `/knowledge/${slug}`, noIndex: true });
  }

  return createMetadata({
    title: article.title,
    path: `/knowledge/${article.slug}`,
    description: article.excerpt,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          articleSchema(article),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Knowledge Center", path: "/knowledge" },
            { name: article.title, path: `/knowledge/${article.slug}` },
          ]),
        ]}
      />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/5 pb-12 pt-12 sm:pt-16">
        <GlowOrbs />
        <Container size="narrow">
          <Link
            href="/knowledge"
            className="inline-flex items-center gap-1.5 text-sm text-foreground-muted transition-colors hover:text-white"
          >
            <ArrowLeft size={15} aria-hidden />
            Back to Knowledge Center
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200">
              <Icon name={article.icon} size={22} />
            </span>
            <Badge tone="royal">{article.category}</Badge>
          </div>

          <h1 className="mt-5 text-display-lg text-white">{article.title}</h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-foreground-muted">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground-subtle">
            <span className="flex items-center gap-1.5">
              <User size={14} aria-hidden />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} aria-hidden />
              {formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} aria-hidden />
              {article.readingTime} min read
            </span>
          </div>
        </Container>
      </section>

      {/* Body */}
      <Container size="narrow" className="py-14 sm:py-16">
        <div className="flex flex-col gap-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold text-white">{section.heading}</h2>
              <div className="mt-4 flex flex-col gap-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-pretty text-base leading-relaxed text-foreground-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-4 grid gap-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-base text-foreground-muted"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-accent-400"
                        aria-hidden
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {/* Author note */}
        <Card highlight className="mt-12 p-6 sm:p-7">
          <p className="text-sm leading-relaxed text-foreground-muted">
            This guide is for general information only and does not constitute
            professional advice. For guidance specific to your situation,{" "}
            <Link href="/contact" className="font-medium text-royal-300 hover:text-white">
              book a free consultation
            </Link>{" "}
            with our team.
          </p>
        </Card>
      </Container>

      {/* Related */}
      {related.length > 0 ? (
        <Container size="wide" className="pb-8">
          <h2 className="text-2xl font-semibold text-white">Keep reading</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </Container>
      ) : null}

      <CtaBanner />
    </>
  );
}
