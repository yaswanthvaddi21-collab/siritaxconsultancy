import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Article } from "@/types";
import { formatDate } from "@/lib/utils";
import { Badge, Card, Icon } from "@/components/ui";

/** Summary card for a knowledge-center article. */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <Card interactive highlight className="group h-full">
      <Link
        href={`/knowledge/${article.slug}`}
        className="flex h-full flex-col gap-4 p-6 focus-visible:outline-none sm:p-7"
      >
        <div className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-royal-500/10 text-royal-200">
            <Icon name={article.icon} size={20} />
          </span>
          <Badge tone="neutral">{article.category}</Badge>
        </div>

        <h3 className="text-lg font-semibold text-white">{article.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-foreground-muted">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-foreground-subtle">
          <span className="flex items-center gap-1.5">
            <Clock size={13} aria-hidden />
            {article.readingTime} min read · {formatDate(article.publishedAt)}
          </span>
          <ArrowUpRight
            size={16}
            className="text-royal-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </div>
      </Link>
    </Card>
  );
}
