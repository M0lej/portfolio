"use client";

import { ReactNode, useState } from "react";
import Window from "../window";
import { ArrowUpRightStroke, GitRepoForked, User } from "@boxicons/react";
import Image from "next/image";
import Tag from "./tag";
import IconLink, { IconPosition } from "../icon-link";
import { Category } from "@/app/resources/data";

type props = {
  title: string;
  titleImageTone: "light" | "dark";
  className?: string;
  contentClassName?: string;
  topBar?: boolean;
  tags: string[];
  tagsIcons: ReactNode[];
  githubHref?: string;
  demoHref?: string;
  imgPath: string;
  imagePosition?: "left" | "center";
  description: string;
  category: Category;
  index?: number;
};

export default function ProjectWindow({
  title,
  titleImageTone,
  className,
  topBar = false,
  tags,
  tagsIcons,
  githubHref,
  demoHref,
  imgPath,
  imagePosition = "center",
  description,
  index,
}: props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Window
      title={title}
      className={`${className}`}
      icon={<GitRepoForked />}
      topBar={topBar}
      contentClassName="!p-0"
      index={index}
    >
      <div
        className="group relative isolate w-full aspect-16/10 min-h-64 overflow-hidden rounded-[calc(0.75rem_-_1px)]"
        onClick={(event) => {
          if (!window.matchMedia("(max-width: 520px)").matches) return;
          if (
            event.target instanceof Element &&
            event.target.closest("a, button")
          ) {
            return;
          }
          setMobileOpen((open) => !open);
        }}
      >
        <Image
          src={imgPath}
          alt={title}
          fill
          className={`object-cover ${imagePosition === "left" ? "object-left" : "object-center"}`}
          sizes="(max-width: 870px) calc(100vw - 2.5rem), calc(50vw - 1.625rem)"
        />

        <h1
          aria-hidden={mobileOpen}
          className={`absolute top-4 right-4 z-20 max-w-[70%] text-right text-xl font-bold transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0 ${
            titleImageTone === "dark"
              ? "text-deep-blue drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"
              : "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]"
          } ${mobileOpen ? "max-[520px]:opacity-0" : ""}`}
        >
          {title}
        </h1>

        <aside
          className={`absolute inset-y-0 right-0 z-10 flex w-[58%] max-[520px]:w-full flex-col pt-15 border-l border-white/10 bg-window-gradient p-5 shadow-[-12px_0_30px_rgba(10,11,38,0.35)] backdrop-blur-sm transition-transform duration-500 ease-out translate-x-[105%] group-hover:translate-x-0 group-focus-within:translate-x-0 ${
            mobileOpen ? "max-[520px]:translate-x-0" : ""
          }`}
        >
          <h1 className="absolute top-4 right-4 max-w-[70%] text-right text-xl font-bold text-foreground">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-secondary">
            {description}
          </p>

          <div
            className="mt-4 flex flex-wrap items-center gap-3"
            aria-label="Technologie"
          >
            {tags?.map((tagName: string, index) => (
              <Tag name={tagName} key={index} icon={tagsIcons[index]} />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {githubHref && (
              <IconLink
                icon={<User />}
                label="Github"
                href={githubHref}
                iconPos={IconPosition.start}
                target="_blank"
              />
            )}
            {demoHref && (
              <IconLink
                icon={<ArrowUpRightStroke />}
                label="Demo"
                href={demoHref}
                filled
                target="_blank"
              />
            )}
          </div>
        </aside>
      </div>
    </Window>
  );
}
