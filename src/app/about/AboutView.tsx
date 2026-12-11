"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLang } from "@/contexts/LangContext";
import { SHOWCASE } from "./showcase";
import { useContact } from "@/contexts/ContactContext";
import "./about.css";

const PORTRAIT = "/images/about/putri-portrait.webp";
const LINKEDIN = "https://www.linkedin.com/in/putri-zaharapro/";
const TOOLS = ["Photoshop", "Illustrator", "Procreate", "Blender", "ZBrush", "After Effects"];

/* ── i18n ──────────────────────────────────────────────────── */
const copy = {
  en: {
    aria: "About Putri Zahara",
    nav: {
      label: "Main navigation",
      home: "Home", portfolio: "Portfolio", about: "About",
      linkedin: "LinkedIn", contact: "Contact",
      lang: "Passer le site en français",
    },
    alt: "Black and white portrait of Putri Zahara, chin resting on her hand",
    scroll: "Scroll",
    role: "Concept Artist & Illustrator",
    place: "Lyon, France",
    school: "Gaming Campus Lyon · 4th year",
    status: "Available — Work-study & Internship",
    aboutTitle: "About",
    bio: [
      <>I&apos;ve always been drawn to worlds that feel lived-in, the kind where every corner has a story. I work across <b>concept art and UI/UX design</b>, moving between environments, characters, and visual systems depending on where I&apos;m needed.</>,
      <>I&apos;m a better designer in a <b>team</b> than alone. The best ideas come from friction and iteration. I like ambitious briefs, honest feedback, and projects worth caring about.</>,
    ],
    workTitle: "Work",
    work: [
      ["Concept Art", "Environments, props and key art for games and film."],
      ["Characters", "Silhouettes, costume and expression work, turnarounds."],
      ["UI / UX", "Interfaces and visual systems that hold together in production."],
    ],
    toolsTitle: "Tools",
    showcaseMore: "See the full portfolio",
    recTitle: "Recommendation",
    quote: "Putri consistently created stunning work that followed the company's style and branding guides perfectly. She has a remarkable ability to translate a vision onto paper rapidly. She was crucial to the 2D environment workflow, bringing ideas and references into final 2D renders that our 3D artists could seamlessly take over. What sets Putri apart is her enthusiastic mindset; she requires no micromanagement and possesses a great intuition for knowing exactly when to ask for feedback and how to apply it to her designs.",
    recName: "Jasper Ising",
    recRole: "3D Environment Artist · Technical Artist — Olive Branch Interactive",
    outro: "Let's make something together",
    rights: "All rights reserved",
    legal: "Legal notice & privacy",
  },
  fr: {
    aria: "À propos de Putri Zahara",
    nav: {
      label: "Navigation principale",
      home: "Accueil", portfolio: "Portfolio", about: "À propos",
      linkedin: "LinkedIn", contact: "Contact",
      lang: "Switch the site to English",
    },
    alt: "Portrait en noir et blanc de Putri Zahara, le menton posé sur la main",
    scroll: "Défiler",
    role: "Concept Artist & Illustratrice",
    place: "Lyon, France",
    school: "Gaming Campus Lyon · 4ème année",
    status: "Disponible — Alternance & stage",
    aboutTitle: "À propos",
    bio: [
      <>Étudiante internationale en <b>Arts Graphiques – Concept Art</b>, j&apos;ai toujours été passionnée par la création de mondes et de personnages pour les <b>jeux vidéo et le cinéma</b>. Je passe des environnements aux personnages selon les besoins du projet.</>,
      <>Je crois profondément en la force du <b>travail d&apos;équipe</b> : les meilleures idées naissent de la collaboration, des retours honnêtes et de l&apos;itération.</>,
    ],
    workTitle: "Travail",
    work: [
      ["Concept Art", "Environnements, props et key art pour le jeu et le cinéma."],
      ["Personnages", "Silhouettes, costumes, expressions et turnarounds."],
      ["UI / UX", "Interfaces et systèmes visuels qui tiennent en production."],
    ],
    toolsTitle: "Outils",
    showcaseMore: "Voir tout le portfolio",
    recTitle: "Recommandation",
    quote: "Putri a constamment produit un travail remarquable en suivant parfaitement les guides de style et d'identité visuelle de l'entreprise. Elle a une capacité remarquable à traduire une vision sur papier rapidement. Elle était essentielle au workflow 2D, transformant idées et références en rendus finaux que nos artistes 3D pouvaient reprendre sans friction. Ce qui distingue Putri, c'est son état d'esprit enthousiaste ; elle ne nécessite aucune microgestion et possède une excellente intuition pour savoir quand demander des retours et comment les appliquer.",
    recName: "Jasper Ising",
    recRole: "3D Environment Artist · Technical Artist — Olive Branch Interactive · traduit de l'anglais",
    outro: "Créons quelque chose ensemble",
    rights: "Tous droits réservés",
    legal: "Mentions légales & confidentialité",
  },
} as const;

/* ══════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════ */

export default function AboutView({ fontClass }: { fontClass: string }) {
  const { lang, toggle } = useLang();
  const { open: openContact } = useContact();
  const c = copy[lang];

  const mainRef = useRef<HTMLElement>(null);

  // Reveals on scroll
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    main.classList.add("ab-js");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    main.querySelectorAll<HTMLElement>("[data-io]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main ref={mainRef} className={`ab ${fontClass}`} aria-label={c.aria}>

      {/* ════════════ MASTHEAD + PHOTO ════════════ */}
      {/* Les deux partagent une hauteur d'ecran: la photo prend ce que la bande laisse,
         sinon un fond blanc apparait en bas sur les grands ecrans. */}
      <div className="ab-top">
      <header className="ab-head">
        <h1 className="ab-name">
          <span className="ab-name-a">Putri</span>
          <span className="ab-name-b">Zahara</span>
        </h1>

        <nav className="ab-nav" aria-label={c.nav.label}>
          <Link href="/">{c.nav.home}</Link>
          <Link href="/portfolio">{c.nav.portfolio}</Link>
          <Link href="/about" aria-current="page" className="is-on">{c.nav.about}</Link>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">{c.nav.linkedin}</a>
          <button type="button" onClick={openContact}>{c.nav.contact}</button>
          <button type="button" onClick={toggle} className="ab-lang" aria-label={c.nav.lang}>
            {/* key: au changement React remonte le span, ce qui rejoue la bascule. */}
            <span key={lang}>{lang === "en" ? "FR" : "EN"}</span>
          </button>
        </nav>
      </header>

      {/* ════════════ PHOTO ════════════ */}
      <section className="ab-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PORTRAIT} alt={c.alt} className="ab-shot-img" draggable={false} fetchPriority="high" />

        <a href="#about" className="ab-scroll" aria-label={c.scroll}>
          <svg viewBox="0 0 24 40" aria-hidden="true">
            <path d="M12 2v32" />
            <path d="M4 26l8 8 8-8" />
          </svg>
          <span>{c.scroll}</span>
        </a>
      </section>
      </div>

      {/* ════════════ EXTRAITS PORTFOLIO ════════════ */}
      {/* Bande en defilement continu: la liste est doublee pour boucler sans saut. */}
      <div className="ab-strip">
        <ul className="ab-track">
          {[...SHOWCASE, ...SHOWCASE].map((img, i) => (
            <li key={i} aria-hidden={i >= SHOWCASE.length || undefined}>
              <img
                src={img.src}
                alt={i < SHOWCASE.length ? img[lang] : ""}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>

      <p className="ab-strip-cap">
        <Link href="/portfolio">{c.showcaseMore} <span aria-hidden="true">→</span></Link>
      </p>

      {/* ════════════ ABOUT ════════════ */}
      <section id="about" className="ab-sec ab-about" data-io>
        <p className="ab-kicker">{c.aboutTitle}</p>
        <div className="ab-about-grid">
          <div className="ab-bio">
            {c.bio.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <dl className="ab-facts">
            <div><dt>{c.role}</dt><dd>{c.place}</dd></div>
            <div><dt>{c.school}</dt><dd>{c.status}</dd></div>
          </dl>
        </div>
      </section>

      {/* ════════════ WORK ════════════ */}
      <section className="ab-sec ab-work" data-io>
        <p className="ab-kicker">{c.workTitle}</p>
        <ul>
          {c.work.map(([title, text]) => (
            <li key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ul>

        <p className="ab-kicker ab-kicker-sub">{c.toolsTitle}</p>
        <ul className="ab-tools">
          {TOOLS.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>

      {/* ════════════ RECOMMENDATION ════════════ */}
      <section className="ab-sec ab-rec" data-io>
        <p className="ab-kicker">{c.recTitle}</p>
        <figure>
          <blockquote>{c.quote}</blockquote>
          <figcaption>
            <strong>{c.recName}</strong>
            <span>{c.recRole}</span>
          </figcaption>
        </figure>
      </section>

      {/* ════════════ CONTACT ════════════ */}
      <section className="ab-sec ab-outro" data-io>
        <h2>{c.outro} <span aria-hidden="true">→</span></h2>
        <div className="ab-outro-links">
          <button type="button" onClick={openContact}>{c.nav.contact}</button>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">{c.nav.linkedin}</a>
          <Link href="/portfolio">{c.nav.portfolio}</Link>
        </div>
      </section>

      <footer className="ab-foot">
        <span>© {new Date().getFullYear()} Putri Zahara — {c.rights}</span>
        <Link href="/legal">{c.legal}</Link>
      </footer>
    </main>
  );
}
