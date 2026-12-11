import Image from "next/image";
import type { Project } from "./data";

export function ProjectLogo({
  logo,
  title,
}: {
  logo: NonNullable<Project["logo"]>;
  title: string;
}) {
  return (
    <Image
      {...logo}
      alt={title}
      className="block h-auto w-auto max-h-36 max-w-full object-contain object-left"
    />
  );
}
