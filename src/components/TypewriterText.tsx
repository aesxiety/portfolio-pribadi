"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TypewriterText({ text }: { text: string }) {
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const container = textRef.current;
      const visualText = container?.querySelector(".typewriter-visual");
      if (!container || !visualText) return;

      const characters = Array.from(text);
      const progress = { count: 0 };
      const motionMedia = gsap.matchMedia();

      motionMedia.add(
        {
          desktop: "(min-width: 761px)",
          mobile: "(max-width: 760px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          if (conditions?.reduceMotion) return;

          const tween = gsap.to(progress, {
            count: characters.length,
            duration: Math.min(
              3.2,
              Math.max(1.4, characters.length * (conditions?.mobile ? 0.035 : 0.026)),
            ),
            ease: "none",
            snap: { count: 1 },
            paused: true,
            onUpdate: () => {
              visualText.textContent = characters.slice(0, progress.count).join("");
            },
            onStart: () => container.classList.add("is-typing"),
            onComplete: () => container.classList.remove("is-typing"),
          });

          const startTyping = () => {
            progress.count = 0;
            visualText.textContent = "";
            tween.restart();
          };

          ScrollTrigger.create({
            trigger: container,
            start: "top 50%",
            end: "+=500",
            onEnter: startTyping,
            onEnterBack: startTyping,
            onLeaveBack: () => {
              tween.pause(0);
              progress.count = 0;
              visualText.textContent = "";
              container.classList.remove("is-typing");
            },
          });

          return () => {
            visualText.textContent = text;
            container.classList.remove("is-typing");
          };
        },
      );

      return () => motionMedia.revert();
    },
    { scope: textRef, dependencies: [text], revertOnUpdate: true },
  );

  return (
    <span className="typewriter-text" ref={textRef}>
      <span className="typewriter-visual" aria-hidden="true">{text}</span>
      <span className="typewriter-caret" aria-hidden="true" />
      <span className="visually-hidden">{text}</span>
    </span>
  );
}
