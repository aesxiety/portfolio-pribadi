"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { copy, experiences, profile, projects, skillGroups, type Language } from "@/data/portfolio";
import { usePortfolioMotion } from "@/hooks/usePortfolioMotion";
import TypewriterText from "@/components/TypewriterText";

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<Language>("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const navTargets = ["tentang", "pengalaman", "proyek", "keahlian", "pendidikan", "kontak"];
  const setMenuClosed = useCallback(() => setMenuOpen(false), []);
  const closeMobileMenu = usePortfolioMotion(pageRef, setMenuClosed);

  useGSAP(
    () => {
      if (!menuOpen) return;

      gsap.fromTo(
        ".nav a",
        { autoAlpha: 0, y: -10 },
        { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.035, ease: "power2.out" },
      );
    },
    { scope: pageRef, dependencies: [menuOpen], revertOnUpdate: true },
  );

  useEffect(() => {
    if (!menuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeMobileMenu();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen, closeMobileMenu]);

  function switchLanguage(next: Language) {
    setLang(next);
    document.documentElement.lang = next;
  }

  return (
    <div className="portfolio-home" ref={pageRef}>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Dwi Reza Ariyadi — Beranda">
          DRA<span>.</span>
        </Link>
        <nav id="primary-navigation" className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navigasi utama">
          {t.nav.map((label, index) => (
            <a key={label} href={`#${navTargets[index]}`} onClick={() => menuOpen && closeMobileMenu()}>
              <span>0{index + 1}</span>{label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="lang-switch" type="button" onClick={() => switchLanguage(lang === "id" ? "en" : "id")} aria-label="Ganti bahasa">
            {lang === "id" ? "ID" : "EN"}
            <span>↗</span>
          </button>
          <button className="menu-button" type="button" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => menuOpen ? closeMobileMenu() : setMenuOpen(true)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-index">PORTFOLIO / 2026</div>
          <div className="hero-grid">
            <div>
              <p className="eyebrow"><span />{t.availability}</p>
              <h1 id="hero-title"><span className="hero-line">DWI REZA</span><br /><span className="hero-line hero-name">ARIYADI</span></h1>
            </div>
            <aside className="hero-aside">
              <p className="role">{t.role}</p>
              <p className="specialization">{t.specialization}</p>
              <a className="button button-blue" href="#proyek">{t.viewWork}<ArrowDownRight size={20} /></a>
            </aside>
          </div>
          <div className="hero-ticker" aria-hidden="true">
            <span>DATA</span><b>◆</b><span>SOFTWARE</span><b>◆</b><span>IOT</span><b>◆</b><span>EDGE AI</span>
          </div>
        </section>

        <section className="intro section-shell" id="tentang">
          <div className="section-label">01 / {t.about}</div>
          <div className="intro-copy">
            <p><TypewriterText text={t.intro} /></p>
          </div>
          <div className="intro-detail">
            <p>{t.aboutText}</p>
            <dl>
              <div><dt>{lang === "id" ? "Lokasi" : "Based in"}</dt><dd>{profile.location}</dd></div>
              <div><dt>Education</dt><dd>S1 Informatika</dd></div>
            </dl>
          </div>
        </section>

        <section className="projects-section" id="proyek">
          <div className="section-heading section-shell">
            <div className="section-label">02 / {lang === "id" ? "Karya" : "Work"}</div>
            <h2>{t.projects}</h2>
            <span className="count">(06)</span>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <Link className="project-row" href={`/projects/${project.slug}`} key={project.slug}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <p>{project.category}</p>
                  <h3>{project.title[lang]}</h3>
                </div>
                <p className="project-summary">{project.summary[lang]}</p>
                <span className="project-arrow"><ArrowUpRight /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="experience section-shell" id="pengalaman">
          <div className="section-heading">
            <div className="section-label">03 / Timeline</div>
            <h2>{t.experience}</h2>
          </div>
          <div className="timeline">
            {experiences.map((item, index) => (
              <article className="timeline-row" key={item.company}>
                <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.role[lang]}</h3>
                  <p className="company">{item.company} <span>/ {item.type}</span></p>
                </div>
                <p className="timeline-description">{item.description[lang]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section" id="keahlian">
          <div className="section-heading section-shell">
            <div className="section-label">04 / Stack</div>
            <h2>{t.skills}</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{group.label}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="education section-shell" id="pendidikan">
          <div className="section-heading">
            <div className="section-label">05 / Foundation</div>
            <h2>{t.education}</h2>
          </div>
          <div className="education-grid">
            <article>
              <p>2022 — 2026</p>
              <h3>Universitas Mulawarman</h3>
              <strong>S1 Informatika / GPA 3.66</strong>
            </article>
            <article>
              <p>2018 — 2022</p>
              <h3>SMK Negeri 1 Balikpapan</h3>
              <strong>Teknik Otomasi Industri</strong>
            </article>
            <article>
              <p>Feb — Jul 2025</p>
              <h3>Coding Camp — DBS Foundation</h3>
              <strong>Machine Learning Engineer</strong>
            </article>
          </div>
        </section>

        <section className="contact" id="kontak">
          <div className="contact-grid">
            <p>06 / {lang === "id" ? "Kontak" : "Contact"}</p>
            <h2>{t.contact}</h2>
            <div className="contact-actions">
              <a className="button button-lime" href={`mailto:${profile.email}`}><Mail size={20} />{profile.email}</a>
              <a className="button button-white" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={20} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <Link className="brand" href="/">DRA<span>.</span></Link>
        <p>© 2026 DWI REZA ARIYADI</p>
        <a href="#hero-title" aria-label="Kembali ke atas">TOP ↑</a>
      </footer>
    </div>
  );
}
