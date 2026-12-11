"use client";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { Project } from "./data";

type ProjectMediaProps = {
  project: Project;
  sizes: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
  still?: boolean;
};

export function ProjectMedia({
  project,
  sizes,
  className,
  priority,
  decorative,
  still,
}: ProjectMediaProps) {
  const t = useTranslations("caseStudy");
  const reducedMotion = useReducedMotion();

  if (project.video && !reducedMotion && !still) {
    return (
      <video
        src={project.video}
        poster={project.image}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden={decorative || undefined}
        aria-label={
          decorative ? undefined : t("showcase", { project: project.title })
        }
        className={cn("absolute inset-0 size-full object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={project.image}
      alt={decorative ? "" : t("screenshot", { project: project.title })}
      fill
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={cn("object-cover", className)}
    />
  );
}
