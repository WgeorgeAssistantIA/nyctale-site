import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXE_URL, STORE_URL, trackDownload, trackStoreDownload } from "@/lib/download";
import { CTA_ARTICLES } from "@/lib/blog-cta";
import type { Lang } from "@/lib/lang";

const TEXTES = {
  fr: {
    milieuTitre: "Vous voulez connaître la cause sur votre PC ?",
    milieuTexte:
      "Nyctale fait ce diagnostic à votre place en 19 secondes, et vous l'explique sans jargon. En lecture seule, rien n'est envoyé en ligne.",
    finTitre: "Arrêtez de deviner : faites le diagnostic",
    finTexte:
      "Nyctale analyse votre ordinateur en 19 secondes et dit en clair ce qui le ralentit ou le fait chauffer — y compris quand aucun logiciel ne peut le réparer.",
    store: "Installer depuis le Microsoft Store",
    exe: "ou télécharger l'installeur Windows (.exe)",
    note: "Diagnostic offert · Windows 10 et 11 · aucune inscription",
    alt: "Verdict réel de Nyctale : le problème ne vient pas d'un logiciel, mais du refroidissement",
  },
  en: {
    milieuTitre: "Want to know the cause on your own PC?",
    milieuTexte:
      "Nyctale runs this diagnostic for you in 19 seconds and explains it without jargon. Read-only, nothing is sent online.",
    finTitre: "Stop guessing: run the diagnostic",
    finTexte:
      "Nyctale scans your computer in 19 seconds and tells you in plain words what is slowing it down or heating it up — even when no software can fix it.",
    store: "Get it from the Microsoft Store",
    exe: "or download the Windows installer (.exe)",
    note: "Diagnostic included · Windows 10 and 11 · no sign-up",
    alt: "Real Nyctale verdict: the problem is not software, it is the cooling",
  },
} satisfies Record<Lang, unknown>;

type Props = { lang: Lang; variante: "milieu" | "fin"; slug: string; avecCapture?: boolean };

export function DiagnosticCta({ lang, variante, slug, avecCapture = true }: Props) {
  const t = TEXTES[lang];
  const origine = `blog_${variante}_${slug}`;
  const fin = variante === "fin";
  // Encart du milieu : texte propre à l'article quand il existe.
  const propre = fin ? undefined : CTA_ARTICLES[slug];
  const titre = propre?.titre ?? (fin ? t.finTitre : t.milieuTitre);
  const texte = propre?.texte ?? (fin ? t.finTexte : t.milieuTexte);

  return (
    <aside
      className={`not-prose rounded-xl border border-primary/40 bg-card p-6 ${fin ? "md:p-8" : ""}`}
    >
      <p className={`font-semibold tracking-tight ${fin ? "text-2xl" : "text-lg"}`}>
        {titre}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{texte}</p>
      {fin && avecCapture && (
        <img
          src={`/verdict-${lang}-960.webp`}
                srcSet={`/verdict-${lang}-640.webp 640w, /verdict-${lang}-960.webp 960w, /verdict-${lang}.webp ${lang === "fr" ? 1236 : 1140}w`}
                sizes="(max-width: 768px) 100vw, 768px"
          alt={t.alt}
          width={lang === "fr" ? 1236 : 1140}
          height={1050}
          loading="lazy"
          className="mt-6 w-full rounded-lg border border-border"
        />
      )}
      <div className="mt-5 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackStoreDownload(origine)}
        >
          <Button className="gap-2">
            {t.store} <ArrowRight className="h-4 w-4" />
          </Button>
        </a>
        <a
          href={EXE_URL}
          onClick={() => trackDownload(origine)}
          className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          {t.exe}
        </a>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{t.note}</p>
    </aside>
  );
}
