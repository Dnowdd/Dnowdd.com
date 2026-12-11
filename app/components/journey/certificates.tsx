"use client";

import { OrgLogo } from "@/components/org-logo";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import { useState } from "react";

type Certificate = {
  title: string;
  issuer: string;
  logo?: string;
  year?: string;
  url?: string;
};

const PAGE = 6;
const EASE = [0.22, 1, 0.36, 1] as const;

export function Certificates() {
  const { certificates } = useMessages();
  const t = useTranslations("certificates");
  const [limit, setLimit] = useState(PAGE);

  const items = certificates.items as Certificate[];
  if (items.length === 0) return null;

  const shown = items.slice(0, limit);
  const remaining = items.length - shown.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="flex flex-col gap-6 pt-8 md:pt-16"
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
        {certificates.label}
      </p>

      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {shown.map((item, i) => (
            <motion.li
              key={`${item.title}-${item.issuer}`}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.4,
                  ease: EASE,
                  delay: (i % PAGE) * 0.04,
                },
              }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <CertificateCard item={item} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {items.length > PAGE && (
        <button
          type="button"
          onClick={() => setLimit(remaining > 0 ? limit + PAGE : PAGE)}
          className="self-start font-mono text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-neutral-200"
        >
          {remaining > 0 ? t("loadMore", { count: remaining }) : t("showLess")}
        </button>
      )}
    </motion.div>
  );
}

function CertificateCard({ item }: { item: Certificate }) {
  const t = useTranslations("certificates");
  const inProgress = !item.year;

  const content = (
    <>
      <OrgLogo logo={item.logo} name={item.issuer} size={36} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-sm text-neutral-200 transition-colors group-hover:text-neutral-50">
          {item.title}
        </span>
        <span className="flex items-center gap-1.5 truncate font-mono text-[11px] uppercase tracking-wider text-neutral-500">
          <span className="truncate">{item.issuer}</span>
          <span aria-hidden>·</span>
          {inProgress ? (
            <span className="flex shrink-0 items-center gap-1.5 text-primary">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              {t("inProgress")}
            </span>
          ) : (
            <span className="shrink-0">{item.year}</span>
          )}
        </span>
      </span>
      {item.url && (
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 text-neutral-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
        />
      )}
    </>
  );

  const cardClassName =
    "group flex items-center gap-3 rounded-lg border border-neutral-800/70 p-3";

  if (!item.url) return <div className={cardClassName}>{content}</div>;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("view", { title: item.title, issuer: item.issuer })}
      className={cn(
        cardClassName,
        "transition-colors duration-300 hover:border-neutral-700 hover:bg-neutral-900/50",
      )}
    >
      {content}
    </a>
  );
}
