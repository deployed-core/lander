"use client";

import type { MouseEvent, ReactNode } from "react";
import s from "./consultation.module.css";

function scrollToForm(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const section = document.getElementById("form");
  if (!section) return;

  // Animate clicks only. A shared #form URL should open directly at the form.
  event.preventDefault();
  if (window.location.hash !== "#form") window.history.pushState(null, "", "#form");
  section.focus({ preventScroll: true });
  section.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
}

export default function ConsultationLink({ children }: { children: ReactNode }) {
  return (
    <a className={s.button} href="#form" onClick={scrollToForm}>
      {children}
      <img src="/assets/icon-arrow-navy.png" alt="" width={13} height={12} />
    </a>
  );
}
