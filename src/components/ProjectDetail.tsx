"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { profile, projects, type Language } from "@/data/portfolio";
import { usePortfolioMotion } from "@/hooks/usePortfolioMotion";

type Project = (typeof projects)[number];

export default function ProjectDetail({ project }: { project: Project }) {
  const pageRef = useRef<HTMLElement>(null);
  const [lang, setLang] = useState<Language>("id");
  usePortfolioMotion(pageRef, () => undefined);

  function switchLanguage(next: Language) {
    setLang(next);
    document.documentElement.lang = next;
  }

  return (
    <main className="case-page" ref={pageRef}>
      <header className="case-header">
        <Link className="brand" href="/" aria-label="Kembali ke beranda">DRA<span>.</span></Link>
        <div className="case-header-actions">
          <button className="lang-switch" type="button" onClick={() => switchLanguage(lang === "id" ? "en" : "id")} aria-label="Ganti bahasa">
            {lang === "id" ? "ID" : "EN"}<span>↗</span>
          </button>
          <Link className="back-link" href="/#proyek"><ArrowLeft size={18} />{lang === "id" ? "Semua proyek" : "All projects"}</Link>
        </div>
      </header>
      <section className="case-hero">
        <div>
          <p className="case-meta">{project.number} / {project.category}</p>
          <h1>{project.title[lang]}</h1>
        </div>
        <p className="case-status">{project.status[lang]}</p>
      </section>
      <section className="case-content">
        <aside>
          <p>{lang === "id" ? "RINGKASAN" : "SUMMARY"}</p>
          <p>{project.summary[lang]}</p>
        </aside>
        <div className="case-details">
          <article>
            <p>01 / {lang === "id" ? "Tujuan" : "Objective"}</p>
            <h2>{project.objective[lang]}</h2>
          </article>
          <article>
            <p>02 / {lang === "id" ? "Pendekatan" : "Approach"}</p>
            <h2>{project.approach[lang]}</h2>
          </article>
          <article>
            <p>03 / {lang === "id" ? "Teknologi" : "Technology"}</p>
            <ul>{project.tech.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          {"live" in project && project.live && (
            <a className="button button-blue" href={project.live} target="_blank" rel="noreferrer">
              {lang === "id" ? "Kunjungi website" : "Visit website"} <ArrowUpRight size={20} />
            </a>
          )}
        </div>
      </section>
      <footer className="case-footer">
        <p>{lang === "id" ? "BERMINAT BERKOLABORASI?" : "INTERESTED IN COLLABORATING?"}</p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </footer>
    </main>
  );
}
