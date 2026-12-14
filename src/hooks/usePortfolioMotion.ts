"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, type RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function usePortfolioMotion(
  rootRef: RefObject<HTMLElement | null>,
  onMenuClose: () => void,
) {
  const { contextSafe } = useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const motionMedia = gsap.matchMedia();
      motionMedia.add(
        {
          desktop: "(min-width: 761px)",
          mobile: "(max-width: 760px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          if (conditions?.reduceMotion) return;

          const isMobile = conditions?.mobile ?? false;
          const distance = isMobile ? 14 : 28;
          const reveal = (trigger: Element | null, targets: string, stagger = 0) => {
            if (!trigger) return;
            const elements = trigger.querySelectorAll(targets);
            if (!elements.length) return;

            gsap.fromTo(
              elements,
              { autoAlpha: 0, y: distance },
              {
                autoAlpha: 1,
                y: 0,
                duration: isMobile ? 0.48 : 0.68,
                stagger,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger,
                  start: "top 84%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          };

          const hero = root.querySelector(".hero");
          if (hero) {
            const timeline = gsap.timeline({
              defaults: {
                ease: "power3.out",
                duration: isMobile ? 0.5 : 0.68,
              },
            });

            timeline
              .fromTo(
                hero.querySelector(".eyebrow"),
                { autoAlpha: 0, y: 12 },
                { autoAlpha: 1, y: 0, duration: 0.38, immediateRender: false },
              )
              .fromTo(
                hero.querySelectorAll(".hero-line"),
                { autoAlpha: 0, y: isMobile ? 18 : 34 },
                { autoAlpha: 1, y: 0, stagger: 0.12, immediateRender: false },
                "-=0.1",
              )
              .fromTo(
                hero.querySelector(".hero-aside"),
                { autoAlpha: 0, y: 18 },
                { autoAlpha: 1, y: 0, duration: 0.5, immediateRender: false },
                "-=0.28",
              )
              .fromTo(
                hero.querySelector(".hero-ticker"),
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, immediateRender: false },
                "-=0.25",
              );
          }

          reveal(
            root.querySelector("#tentang"),
            ".section-label, .intro-copy, .intro-detail > *",
            0.08,
          );

          const projects = root.querySelector("#proyek");
          reveal(
            projects?.querySelector(".section-heading") ?? projects,
            ".section-label, h2, .count",
            0.08,
          );
          reveal(projects?.querySelector(".project-list") ?? null, ".project-row", 0.07);

          const experience = root.querySelector("#pengalaman");
          reveal(experience, ".section-heading, .timeline-row", 0.09);

          const skills = root.querySelector("#keahlian");
          reveal(skills, ".section-heading, .skill-card", 0.08);

          const education = root.querySelector("#pendidikan");
          reveal(education, ".section-heading, .education-grid article", 0.09);

          const contact = root.querySelector("#kontak");
          reveal(
            contact,
            ".contact-grid > p, .contact-grid > h2, .contact-actions a",
            0.08,
          );
          reveal(root.querySelector(".portfolio-home footer"), ".brand, p, a:last-child", 0.05);

          root
            .querySelectorAll<HTMLElement>(".case-hero, .case-content, .case-footer")
            .forEach((section) => {
              const targets = section.classList.contains("case-hero")
                ? ".case-meta, h1, .case-status"
                : section.classList.contains("case-content")
                  ? ".case-content > aside, .case-details article, .case-details > .button"
                  : "p, a";
              reveal(section, targets, 0.06);
            });

          const navSections = Array.from(root.querySelectorAll<HTMLAnchorElement>(".nav a"))
            .map((link) => ({ link, section: root.querySelector(link.hash) }))
            .filter(
              (item): item is { link: HTMLAnchorElement; section: Element } =>
                item.section !== null,
            );
          const updateActiveLink = () => {
            const marker = window.innerHeight * 0.45;
            const current = navSections
              .filter(({ section }) => {
                const bounds = section.getBoundingClientRect();
                return bounds.top <= marker && bounds.bottom > marker;
              })
              .at(-1);

            navSections.forEach(({ link }) => link.classList.remove("is-active"));
            current?.link.classList.add("is-active");
          };

          if (navSections.length) {
            ScrollTrigger.create({
              start: 0,
              end: "max",
              onUpdate: updateActiveLink,
            });
            updateActiveLink();
          }
        },
      );

      return () => motionMedia.revert();
    },
    { scope: rootRef },
  );

  const closeMobileMenu = useCallback(() => {
    const nav = rootRef.current?.querySelector(".nav");
    const links = nav?.querySelectorAll("a");

    if (!nav || !links?.length) {
      onMenuClose();
      return;
    }

    contextSafe(() =>
      gsap.to(links, {
        autoAlpha: 0,
        y: -8,
        duration: 0.14,
        stagger: 0.018,
        ease: "power2.in",
        onComplete: onMenuClose,
      }),
    )();
  }, [contextSafe, onMenuClose, rootRef]);

  return closeMobileMenu;
}
