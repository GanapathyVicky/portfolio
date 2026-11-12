"use client";

import { useId, useState, type ReactNode } from "react";
import { ArrowDown } from "./icons";

type MobileDisclosureProps = {
  children: ReactNode;
  label: string;
  lessLabel?: string;
  display?: "block" | "contents";
  className?: string;
  buttonClassName?: string;
};

export default function MobileDisclosure({
  children,
  label,
  lessLabel = "See less",
  display = "block",
  className = "",
  buttonClassName = "",
}: MobileDisclosureProps) {
  const [open, setOpen] = useState(false);
  const contentId = useId();
  const visibleClass = display === "contents" ? "contents" : "block";
  const hiddenClass =
    display === "contents" ? "hidden lg:contents" : "hidden lg:block";

  return (
    <>
      <div
        id={contentId}
        className={`${open ? visibleClass : hiddenClass} ${className}`}
      >
        {children}
      </div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={contentId}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-400/30 hover:bg-white/[0.05] hover:text-white lg:hidden ${buttonClassName}`}
      >
        {open ? lessLabel : label}
        <ArrowDown
          className={`h-4 w-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
    </>
  );
}
