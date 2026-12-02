import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Check,
  Gauge,
  HardDrive,
  Lock,
  MonitorCog,
  Package,
  ShieldCheck,
  Terminal,
  ThermometerSun,
  Wrench,
  Lightbulb,
  ListChecks,
  Handshake,
  UserRound,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SmartScreenDialog } from "@/components/smartscreen-dialog";
import { VideoDialog } from "@/components/video-dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang, type Lang } from "@/lib/lang";
import {
  EXE_URL,
  MICROSOFT_STORE_ID,
  STORE_URL,
  trackDownload,
  trackStoreDownload,
} from "@/lib/download";
import { suivre } from "@/lib/analytics";

function trackCrossLink(target: string) {
  suivre("cross_link_click", { target });
}
function trackAchat(palier: string) {
  suivre("achat_click", { palier });
}
function trackPortableDownload() {
  suivre("portable_download");
}

// Liens de checkout Lemon Squeezy (buy_now_url officiel de chaque produit,
// voir memoire nyctale-lemonsqueezy-identifiants) -- ouverts dans un nouvel
// onglet, l'utilisateur revient sur nyctale.fr apres paiement.
const CHECKOUT = {
  reparation:
    "https://checkout.lafabriknumerique.fr/checkout/buy/a697285b-7c3b-416a-b7ef-d4929cbc95e9",
  pro: "https://checkout.lafabriknumerique.fr/checkout/buy/e8823d08-19d4-4c32-8c99-7bd315f800e7",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      // Titre cale sur les requetes reelles de la Search Console (« ordinateur
      // qui rame », « pourquoi mon ordi rame », « pc ralenti ») : personne ne
      // cherche « PC Diagnostic ».
      { title: "Ordinateur qui rame ou chauffe ? Diagnostic rapide – Nyctale" },
      {
        name: "description",
        content:
          "Nyctale trouve en 19 secondes pourquoi votre PC rame ou chauffe, et vous aide à le corriger. Diagnostic gratuit, version complète à 24,99 €. Windows 10 et 11.",
      },
      {
        property: "og:title",
        content: "Ordinateur qui rame ? Faites le diagnostic avant de le remplacer",
      },
      {
        property: "og:description",
        content:
          "Nyctale trouve en 19 secondes pourquoi votre PC rame ou chauffe, et vous aide à le corriger. 100 % local, sans abonnement.",
      },
      { property: "og:url", content: "https://nyctale.fr/" },
    ],
    links: [
      { rel: "canonical", href: "https://nyctale.fr/" },
      { rel: "alternate", hrefLang: "fr", href: "https://nyctale.fr/" },
      { rel: "alternate", hrefLang: "en", href: "https://nyctale.fr/en" },
      { rel: "alternate", hrefLang: "x-default", href: "https://nyctale.fr/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Nyctale",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Windows, Linux",
          description:
            "Diagnostic et réparation de PC : Nyctale explique en clair pourquoi votre ordinateur chauffe ou ralentit, et vous aide à le corriger. 100% local et privé.",
          url: "https://nyctale.fr/",
          sameAs: [
            "https://www.wikidata.org/wiki/Q141656931",
            `https://apps.microsoft.com/detail/${MICROSOFT_STORE_ID}`,
            "https://nyctale-pc-diagnostic-tool.en.uptodown.com/windows",
          ],
          image: "https://nyctale.fr/nyctale_logo.png",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "La Fabrik Numérique",
          url: "https://www.lafabriknumerique.fr",
          founder: { "@type": "Person", name: "William GEORGE", jobTitle: "Founder", url: "https://www.lafabriknumerique.fr" },
          logo: "https://nyctale.fr/nyctale_logo.png",
          sameAs: [`https://apps.microsoft.com/detail/${MICROSOFT_STORE_ID}`],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Nyctale",
          url: "https://nyctale.fr/",
          inLanguage: "fr",
          description: "Diagnostic de PC : Nyctale explique pourquoi votre ordinateur chauffe ou ralentit et aide à le corriger.",
          publisher: { "@type": "Organization", name: "La Fabrik Numérique", url: "https://www.lafabriknumerique.fr" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: T.fr.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.r,
            },
          })),
        }),
      },
    ],
  }),
  component: Home,
});

export const T = {
  fr: {
    nav: {
      download: "Télécharger",
      blog: "Blog",
      fonctions: "Fonctions",
      tarifs: "Prix",
      faq: "FAQ",
      pro: "Pour les Pros",
    },
    hero: {
      badge: "100% local — rien n'est envoyé en ligne",
      titleLine1: "Avant de remplacer votre PC,",
      titleLine2: "faites le diagnostic",
      subtitle:
        "Nyctale explique en clair pourquoi votre ordinateur chauffe ou ralentit, puis vous aide à le réparer en quelques clics. Pas d'usine à gaz : il est fait pour tout le monde.",
      definition:
        "Nyctale est une application Windows qui diagnostique en local, en 19 secondes, pourquoi un PC chauffe ou ralentit, et aide à corriger la cause, sans envoyer de données en ligne.",
      cta: "Analyser mon PC gratuitement",
      ctaExe: "ou télécharger l'installeur Windows (.exe)",
      ctaSecondary: "Comment ça marche",
      ctaVideo: "Voir la démo (1 min 26)",
      proLink: "Vous êtes un professionnel de la maintenance informatique ? Découvrez l'édition Pro conçue pour vous.",
      priceNote: "Diagnostic offert · Version complète 24,99 € une fois, sans abonnement",
      note: "Windows 10 et 11 — via le Microsoft Store, aucune inscription requise",
      reassurance: [
        "19 secondes",
        "100 % local (lecture seule)",
        "Diagnostic gratuit",
        "Windows 10 & 11",
      ],
    },
    videoModal: {
      title: "Démonstration de Nyctale (1 min 26)",
      subtitle:
        "Diagnostic automatique, verdict clair et nettoyage sécurisé sans jargon.",
    },
    apercu: {
      titre: "Voici ce que Nyctale vous dit",
      texte:
        "Un verdict en français courant, pas un tableau de chiffres : ce qui ne va pas, pourquoi, et quoi faire.",
      franchise:
        "Et quand aucun logiciel ne peut régler le problème, Nyctale vous le dit franchement — plutôt que de vous vendre un nettoyeur ou un PC neuf.",
      legende:
        "Extrait d'un vrai diagnostic : un portable de 4,7 ans qui chauffait sans raison apparente.",
      alt: "Écran de verdict Nyctale : 1 point à surveiller — le problème ne vient pas d'un logiciel, mais du refroidissement",
    },
    problemesTitle: "Que regarde le diagnostic Nyctale ?",
    problemesSubtitle:
      "Un ordinateur qui rame a toujours une cause. Nyctale la trouve, au lieu de vous laisser deviner.",
    problemes: [
      {
        icon: ThermometerSun,
        titre: "Pourquoi il chauffe",
        texte:
          "Un composant tourne en boucle, un programme travaille en arrière-plan sans que vous le voyiez : Nyctale identifie lequel.",
      },
      {
        icon: Gauge,
        titre: "Pourquoi il rame",
        texte:
          'Mémoire saturée, navigateur trop gourmand, démarrage encombré : le diagnostic dit précisément ce qui ralentit la machine, pas juste "votre PC est vieux".',
      },
      {
        icon: HardDrive,
        titre: "Ce qui est vraiment cassé",
        texte:
          "Disque en fin de vie, arrêts anormaux répétés : Nyctale distingue un vrai problème matériel d'un simple réglage à corriger.",
      },
    ],
    etapesTitle: "Comment fonctionne le diagnostic Nyctale ?",
    etapes: [
      {
        n: "1",
        titre: "Lancez l'analyse",
        texte: "Un clic. Aucune donnée n'est envoyée nulle part — tout reste sur votre ordinateur.",
      },
      {
        n: "2",
        titre: "Lisez le verdict",
        texte:
          "Pas de jargon technique : chaque point est expliqué comme à quelqu'un qui n'y connaît rien.",
      },
      {
        n: "3",
        titre: "Agissez, ou pas",
        texte:
          "Si tout va bien, vous économisez un achat inutile. Si un point bloque, Nyctale dit quoi faire.",
      },
    ],
    confiance: {
      t1: "Rien ne quitte votre ordinateur",
      d1: "Nyctale lit les informations de votre machine et les analyse sur place. Aucune connexion internet n'est nécessaire pour établir un diagnostic.",
      t2: "Lecture seule",
      d2: "Le diagnostic ne modifie rien sur votre système. Il lit, il analyse, il explique — la décision reste toujours la vôtre.",
      t3: "Résultats faciles à comprendre",
      d3: "L'application a été pensée pour aller à l'essentiel. Pas de jargon technique ni de graphiques compliqués, juste un diagnostic clair de ce qui ne va pas.",
    },
    transparence: {
      titre: "Ce que Nyctale vérifie, en toute transparence",
      sous: "Pas de score mystère ni de « 1 247 problèmes détectés » : voici les 13 points contrôlés à chaque analyse, et rien d'autre.",
      controles: [
        "Programmes qui s'emballent",
        "Mémoire vive",
        "Navigateur Internet",
        "Économie de mémoire du navigateur",
        "Redémarrages réels",
        "Surchauffe et ralentissements",
        "Arrêts et plantages",
        "Espace libre sur le disque",
        "Santé du disque",
        "Batterie",
        "Programmes lancés au démarrage",
        "Fichiers système de Windows",
        "Charge globale de la machine",
      ],
      engagementsTitre: "Nos engagements",
      engagements: [
        "Nyctale ne vous vendra jamais un PC : son rôle est de vous dire quand un remplacement n'est pas nécessaire.",
        "Il ne modifie rien sans votre accord, et vous dit franchement quand aucun logiciel ne peut régler le problème.",
        "Aucune donnée de votre ordinateur n'est envoyée en ligne : le diagnostic se fait entièrement sur votre machine.",
      ],
      quiTitre: "Qui fait Nyctale ?",
      qui: "Nyctale est développé en France par un développeur indépendant, sous la bannière La Fabrik Numérique (également éditeur de VoxCut, VectorPop et InOneShot). Il est publié sur le Microsoft Store, qui contrôle chaque application avant sa mise en ligne.",
      contact: "Une question, un doute sur un résultat ? Écrivez-nous :",
    },
    pro: {
      badge: "Pensé par des techniciens, pour des techniciens",
      titre: "Vous dépannez des PC ? Nyctale devient votre outil de diagnostic client.",
      texte:
        "Un diagnostic que le client comprend sans jargon, un rapport avant/après qui justifie l'intervention, et une licence qui vous suit sur toutes vos machines d'intervention — même depuis une clé USB, sans connexion internet obligatoire.",
      cta: "Découvrir Nyctale Pro",
    },
    tarifsTitle: "Tarifs",
    tarifsSubtitle: "Voyez d'abord ce qui ne va pas, payez seulement si vous voulez aller plus loin.",
    tarifs: {
      free: {
        titre: "Diagnostic",
        prix: "Gratuit",
        sous: "Pour voir avant de payer",
        pts: [
          "Diagnostic complet, sans limite",
          "Explications en langage clair",
          "Une réparation accompagnée offerte",
        ],
      },
      mid: {
        titre: "Version complète",
        prix: "24,99 €",
        sous: "paiement unique, sans abonnement",
        pts: [
          "Réparations accompagnées illimitées",
          "Surveillance continue : Nyctale vous prévient dès qu'un problème apparaît",
          "Sans compte à créer, tout reste sur votre ordinateur",
        ],
        ancrage:
          "Moins qu'un passage chez un dépanneur (50 à 80 €), bien moins qu'un PC neuf (300 à 800 €).",
      },
      pro: {
        titre: "Pro (dépanneurs)",
        prix: "29,99 €",
        sous: "par mois",
        pts: [
          "Détail technique complet (processus, disque, valeurs brutes)",
          "Rapport avant/après pour le client",
          "Export PDF avec en-tête personnalisé",
          "Sans anti-copie, licence USB",
        ],
        portable: "Télécharger la version portable (clé USB)",
        enSavoirPlus: "Tout savoir sur Nyctale Pro",
      },
      acheter: "Choisir ce palier",
      acheterComplete: "Passer à la version complète",
      acheterGratuit: "Essayer le diagnostic",
    },
    telecharger: {
      titre: "Prêt à savoir ce qui se passe ?",
      sous: "Windows 10 et 11 · Installation en moins d'une minute",
      cta: "Installer depuis le Microsoft Store",
      exe: "Télécharger l'installeur (.exe)",
      smartscreenNote:
        "Windows peut afficher un avertissement SmartScreen car l'appli est encore peu téléchargée. Cliquez sur « Informations complémentaires » puis « Exécuter quand même » pour continuer — l'installeur est sûr.",
      store:
        "Le Microsoft Store installe Nyctale sans avertissement de sécurité de Windows. L'installeur .exe reste disponible si vous préférez.",
      linuxTar: "Linux (.tar.gz)",
      uptodown: "Aussi disponible sur Uptodown",
      linuxAppImage: "Linux (AppImage)",
    },
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Combien coûte Nyctale ?",
        r: "La version complète coûte 24,99 € en une seule fois, sans abonnement : réparations illimitées et surveillance continue. Le diagnostic et une première réparation sont offerts, sans limite de temps, pour essayer avant de décider.",
      },
      {
        q: "Nyctale fonctionne-t-il sur un vieux PC ?",
        r: "Oui. Nyctale est volontairement léger et fonctionne sur Windows 10 et 11, quelle que soit la puissance de la machine — c'est même sur les PC les plus anciens qu'il est le plus utile.",
      },
      {
        q: "Est-ce que Nyctale modifie quelque chose sur mon ordinateur ?",
        r: "Non. Le diagnostic est en lecture seule : il analyse et explique, mais ne touche à aucun réglage sans votre accord explicite pour chaque action proposée.",
      },
      {
        q: "Mes données sont-elles envoyées quelque part ?",
        r: "Non, jamais. Nyctale lit les informations de votre ordinateur et les analyse localement. Aucune connexion internet n'est nécessaire pour établir un diagnostic.",
      },
      {
        q: "Quelle est la différence avec le palier Pro ?",
        r: "Le palier Pro (29,99 €/mois) est pensé pour les dépanneurs informatiques : rapport avant/après à remettre au client, export PDF avec votre en-tête, et une licence utilisable depuis une clé USB sur les PC de vos clients.",
      },
      {
        q: "Nyctale va-t-il essayer de me vendre un nouveau PC ?",
        r: "Non — c'est même l'inverse de sa raison d'être. Nyctale existe pour vous dire si un remplacement est vraiment justifié, ou si un simple réglage suffit.",
      },
    ],
    footer: {
      tagline: "Nyctale — La Fabrik Numérique",
      terms: "CGU / CGV",
      legal: "Mentions légales",
      privacy: "Confidentialité",
      madeBy: "Un logiciel La Fabrik Numérique",
      voxcut: "Découvrez aussi VoxCut",
      contact: "Contact",
    },
  },
  en: {
    nav: {
      download: "Download",
      blog: "Blog",
      fonctions: "Features",
      tarifs: "Pricing",
      faq: "FAQ",
      pro: "For Pros",
    },
    hero: {
      badge: "100% local — nothing is sent online",
      titleLine1: "Before replacing your PC,",
      titleLine2: "run the diagnostic",
      subtitle:
        "Nyctale explains in plain language why your computer overheats or slows down, then helps you fix it in a few clicks. No overly complex tools: it's built for everyone.",
      definition:
        "Nyctale is a Windows application that diagnoses locally, in 19 seconds, why a PC overheats or slows down, and helps fix the cause, without sending any data online.",
      cta: "Analyze my PC for free",
      ctaExe: "or download the Windows installer (.exe)",
      ctaSecondary: "How it works",
      ctaVideo: "Watch demo (1:26 min)",
      proLink: "Are you an IT maintenance professional? Discover the Pro edition built for you.",
      priceNote: "Diagnostic included · Full version €24.99 one-time, no subscription",
      note: "Windows 10 and 11 — via the Microsoft Store, no sign-up required",
      reassurance: [
        "19 seconds",
        "100% local (read-only)",
        "Free diagnostic",
        "Windows 10 & 11",
      ],
    },
    videoModal: {
      title: "Nyctale Live Demo (1:26 min)",
      subtitle:
        "Automated deep scan, plain-language diagnosis, and safe 1-click cleanup.",
    },
    apercu: {
      titre: "Here's what Nyctale tells you",
      texte:
        "A verdict in plain words, not a wall of numbers: what's wrong, why, and what to do about it.",
      franchise:
        "And when no software can fix the problem, Nyctale says so honestly — instead of selling you a cleaner or a new PC.",
      legende:
        "Taken from a real diagnostic: a 4.7-year-old laptop overheating for no obvious reason.",
      alt: "Nyctale verdict screen: 1 thing to watch — the problem is not software, it is the cooling",
    },
    problemesTitle: "What does the Nyctale diagnostic check?",
    problemesSubtitle:
      "A slow computer always has a cause. Nyctale finds it, instead of leaving you to guess.",
    problemes: [
      {
        icon: ThermometerSun,
        titre: "Why it overheats",
        texte:
          "A component stuck in a loop, a program working in the background without you seeing it: Nyctale identifies which one.",
      },
      {
        icon: Gauge,
        titre: "Why it's slow",
        texte:
          'Saturated memory, a memory-hungry browser, a cluttered startup: the diagnostic states precisely what\'s slowing the machine down, not just "your PC is old".',
      },
      {
        icon: HardDrive,
        titre: "What's actually broken",
        texte:
          "A drive nearing end of life, repeated abnormal shutdowns: Nyctale tells apart a real hardware issue from a simple setting to fix.",
      },
    ],
    etapesTitle: "How does the Nyctale diagnostic work?",
    etapes: [
      {
        n: "1",
        titre: "Run the scan",
        texte: "One click. No data is sent anywhere — everything stays on your computer.",
      },
      {
        n: "2",
        titre: "Read the verdict",
        texte:
          "No technical jargon: every point is explained as if to someone who knows nothing about computers.",
      },
      {
        n: "3",
        titre: "Act, or don't",
        texte:
          "If everything's fine, you just saved yourself an unnecessary purchase. If something's wrong, Nyctale tells you what to do.",
      },
    ],
    confiance: {
      t1: "Nothing leaves your computer",
      d1: "Nyctale reads your computer's information and analyzes it on the spot. No internet connection is needed to produce a diagnostic.",
      t2: "Read-only",
      d2: "The diagnostic never changes anything on your system. It reads, it analyzes, it explains — the decision is always yours.",
      t3: "Easy to understand results",
      d3: "The application gets straight to the point. No technical jargon or complicated graphs, just a clear diagnostic of what's wrong.",
    },
    transparence: {
      titre: "What Nyctale checks, in full transparency",
      sous: "No mystery score, no \"1,247 problems found\": here are the 13 points checked in every scan, and nothing else.",
      controles: [
        "Runaway programs",
        "Working memory (RAM)",
        "Web browser",
        "Browser memory saving",
        "Real restarts",
        "Overheating and slowdowns",
        "Crashes and shutdowns",
        "Free disk space",
        "Drive health",
        "Battery",
        "Programs launched at startup",
        "Windows system files",
        "Overall machine load",
      ],
      engagementsTitre: "Our commitments",
      engagements: [
        "Nyctale will never sell you a PC: its job is to tell you when a replacement isn't needed.",
        "It changes nothing without your consent, and tells you plainly when no software can fix the problem.",
        "No data from your computer is sent online: the diagnostic runs entirely on your machine.",
      ],
      quiTitre: "Who makes Nyctale?",
      qui: "Nyctale is developed in France by an independent developer, under the La Fabrik Numérique banner (also behind VoxCut, VectorPop and InOneShot). It is published on the Microsoft Store, which reviews every app before it goes live.",
      contact: "A question, or a doubt about a result? Write to us:",
    },
    pro: {
      badge: "Built by technicians, for technicians",
      titre: "You repair PCs? Nyctale becomes your client diagnostic tool.",
      texte:
        "A diagnostic your client understands without jargon, a before/after report that justifies the intervention, and a license that follows you across every machine you work on — even from a USB drive, no internet connection required.",
      cta: "Discover Nyctale Pro",
    },
    tarifsTitle: "Pricing",
    tarifsSubtitle: "See what's wrong first, pay only if you want to go further.",
    tarifs: {
      free: {
        titre: "Diagnostic",
        prix: "Free",
        sous: "See before you pay",
        pts: ["Full diagnostic, no limit", "Plain-language explanations", "One guided repair included"],
      },
      mid: {
        titre: "Full version",
        prix: "€24.99",
        sous: "one-time payment, no subscription",
        pts: [
          "Unlimited guided repairs",
          "Ongoing monitoring: Nyctale warns you as soon as a problem appears",
          "No account needed, everything stays on your computer",
        ],
        ancrage: "Less than a visit to a repair shop (€50 to €80), far less than a new PC (€300 to €800).",
      },
      pro: {
        titre: "Pro (technicians)",
        prix: "€29.99",
        sous: "per month",
        pts: [
          "Full technical detail (processes, drive, raw values)",
          "Before/after report for the client",
          "PDF export with custom letterhead",
          "No anti-copy, USB license",
        ],
        portable: "Download the portable version (USB drive)",
        enSavoirPlus: "Everything about Nyctale Pro",
      },
      acheter: "Choose this tier",
      acheterComplete: "Get the full version",
      acheterGratuit: "Try the diagnostic",
    },
    telecharger: {
      titre: "Ready to find out what's going on?",
      sous: "Windows 10 and 11 · Install in under a minute",
      cta: "Get it from the Microsoft Store",
      exe: "Download the installer (.exe)",
      smartscreenNote:
        "Windows may show a SmartScreen warning since the app is still new. Click “More info” then “Run anyway” to continue — the installer is safe.",
      store:
        "The Microsoft Store installs Nyctale with no Windows security warning. The .exe installer is still available if you prefer.",
      linuxTar: "Linux (.tar.gz)",
      uptodown: "Also available on Uptodown",
      linuxAppImage: "Linux (AppImage)",
    },
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "How much does Nyctale cost?",
        r: "The full version costs €24.99 once, with no subscription: unlimited repairs and ongoing monitoring. The diagnostic and a first repair are included, with no time limit, so you can try it before deciding.",
      },
      {
        q: "Does Nyctale work on an old PC?",
        r: "Yes. Nyctale is deliberately lightweight and runs on Windows 10 and 11, regardless of how powerful the machine is — it's actually on the oldest PCs that it's most useful.",
      },
      {
        q: "Does Nyctale change anything on my computer?",
        r: "No. The diagnostic is read-only: it analyzes and explains, but never touches any setting without your explicit consent for each proposed action.",
      },
      {
        q: "Is my data sent anywhere?",
        r: "No, never. Nyctale reads your computer's information and analyzes it locally. No internet connection is needed to produce a diagnostic.",
      },
      {
        q: "What's the difference with the Pro tier?",
        r: "The Pro tier (€29.99/month) is built for computer repair technicians: a before/after report to hand to the client, PDF export with your letterhead, and a license usable from a USB drive on client machines.",
      },
      {
        q: "Will Nyctale try to sell me a new PC?",
        r: "No — that's actually the opposite of its purpose. Nyctale exists to tell you whether a replacement is genuinely justified, or whether a simple fix is enough.",
      },
    ],
    footer: {
      tagline: "Nyctale — La Fabrik Numérique",
      terms: "Terms of Service",
      legal: "Legal notice",
      privacy: "Privacy",
      madeBy: "A La Fabrik Numérique software",
      voxcut: "Also check out VoxCut",
      contact: "Contact",
    },
  },
} satisfies Record<Lang, unknown>;

export function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-border bg-secondary p-0.5 text-xs font-medium">
      {(["fr", "en"] as const).map((l) => (
        <Link
          key={l}
          to={l === "en" ? "/en" : "/"}
          onClick={() => {
            suivre("langue_changee", { de: lang, vers: l });
            setLang(l);
          }}
          className={`cursor-pointer rounded-full px-3 py-1 transition ${
            lang === l
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

export function Home({ forceLang }: { forceLang?: Lang } = {}) {
  const [currentLang, setLang] = useLang();
  const [showSmartScreen, setShowSmartScreen] = useState(false);
  const [showVideoDemo, setShowVideoDemo] = useState(false);
  // Vidéo de fond uniquement sur grand écran (et sans « réduire les animations ») :
  // sur mobile on garde l'image poster, bien plus légère pour le LCP.
  const [heroVideo, setHeroVideo] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    setHeroVideo(mq.matches);
  }, []);
  const lang = forceLang ?? currentLang;
  const t = T[lang];

  const handleExeDownload = (source: string) => {
    trackDownload(source);
    setShowSmartScreen(true);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <img src="/nyctale_logo_72.webp" width={72} height={72} alt="Nyctale" className="h-9 w-9 rounded-lg" />
            <span className="text-lg font-semibold tracking-tight max-[359px]:hidden">Nyctale</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="#fonctions"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.fonctions}
            </a>
            <a
              href="#tarifs"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.tarifs}
            </a>
            <a
              href="#faq"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.faq}
            </a>
            <Link
              to="/pro"
              className="text-sm font-medium text-accent-text transition-colors hover:text-primary/80"
            >
              {t.nav.pro}
            </Link>
            <Link
              to="/blog"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.blog}
            </Link>
          </nav>
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Masque sous 640 px : logo + langue + Telecharger remplissent deja
                un ecran de telephone, le Blog reste dans le pied de page. */}
            <Link
              to="/blog"
              className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline md:hidden"
            >
              {t.nav.blog}
            </Link>
            <LangToggle lang={lang} setLang={setLang} />
            <a href="#telecharger">
              <Button size="sm">{t.nav.download}</Button>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <img
          src="/video/hero-poster.jpg"
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {heroVideo && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="/video/hero-poster.jpg"
          >
            <source src="/video/hero-loop.webm" type="video/webm" />
            <source src="/video/hero-loop.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-background/55" />

        <div className="relative mx-auto max-w-4xl px-6 pt-20 pb-16 text-center md:pt-28 md:pb-24">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-accent-text" /> {t.hero.badge}
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            {t.hero.titleLine1}
            <br className="hidden md:block" /> {t.hero.titleLine2}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackStoreDownload("hero")}
            >
              <Button size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/20 gap-2">
                {t.hero.cta} <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                suivre("video_play_click", { video: "presentation", origine: "hero_btn", lang });
                setShowVideoDemo(true);
              }}
              className="h-12 px-6 text-base gap-2 bg-background/80 hover:bg-secondary border-border cursor-pointer"
            >
              <Play className="h-4 w-4 fill-primary text-accent-text" />
              {t.hero.ctaVideo}
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
            {t.hero.reassurance.map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-accent-text" /> {item}
              </span>
            ))}
          </div>

          <div className="mt-4">
            <a
              href={EXE_URL}
              onClick={() => handleExeDownload("hero_exe")}
              className="text-xs text-muted-foreground underline underline-offset-4 transition hover:text-foreground"
            >
              {t.hero.ctaExe}
            </a>
          </div>
          <p className="mt-2 text-xs text-muted-foreground/80">{t.hero.note}</p>
        </div>
      </section>

      {/* APERCU DU VERDICT */}
      <section id="apercu" className="border-t border-border py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">{t.apercu.titre}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t.apercu.texte}</p>
            <p className="mt-4 font-medium leading-relaxed text-foreground/90">
              {t.apercu.franchise}
            </p>
          </div>
          <figure className="mx-auto mt-10 max-w-4xl">
            <div className="group relative overflow-hidden rounded-xl border border-border shadow-2xl shadow-primary/20">
              <img
                src={`/verdict-${lang}-960.webp`}
                srcSet={`/verdict-${lang}-640.webp 640w, /verdict-${lang}-960.webp 960w, /verdict-${lang}.webp ${lang === "fr" ? 1236 : 1140}w`}
                sizes="(max-width: 900px) 100vw, 896px"
                alt={t.apercu.alt}
                width={lang === "fr" ? 1236 : 1140}
                height={1050}
                loading="lazy"
                className="w-full transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <button
                type="button"
                onClick={() => {
                  suivre("video_play_click", { video: "presentation", origine: "apercu_badge", lang });
                  setShowVideoDemo(true);
                }}
                className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-2 rounded-full bg-background/95 px-3.5 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-background border border-border/80 cursor-pointer"
                aria-label={t.hero.ctaVideo}
              >
                <div className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                  <Play className="ml-0.5 h-2.5 w-2.5 sm:h-3 sm:w-3 fill-current" />
                </div>
                <span>{t.hero.ctaVideo}</span>
              </button>
            </div>
            <figcaption className="mt-3 text-center text-xs text-muted-foreground">
              {t.apercu.legende}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* PROBLEMES */}
      <section id="fonctions" className="border-t border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">{t.problemesTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            {t.problemesSubtitle}
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.problemes.map((p) => (
              <Card key={p.titre} className="p-6">
                <p.icon className="h-8 w-8 text-accent-text" />
                <h3 className="mt-4 text-lg font-semibold">{p.titre}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.texte}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENT CA MARCHE */}
      <section id="comment-ca-marche" className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">{t.etapesTitle}</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {t.etapes.map((e) => (
              <div key={e.n} className="text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {e.n}
                </div>
                <h3 className="mt-4 font-semibold">{e.titre}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIANCE */}
      <section className="border-t border-border bg-secondary/30 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-3 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" />
            <div>
              <h3 className="font-semibold">{t.confiance.t1}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.confiance.d1}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MonitorCog className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" />
            <div>
              <h3 className="font-semibold">{t.confiance.t2}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.confiance.d2}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" />
            <div>
              <h3 className="font-semibold">{t.confiance.t3}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.confiance.d3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSPARENCE : preuves de confiance verifiables, pas de faux avis */}
      <section id="transparence" className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">{t.transparence.titre}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            {t.transparence.sous}
          </p>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-x-6 gap-y-3 text-sm sm:grid-cols-2 md:grid-cols-3">
            {t.transparence.controles.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 shrink-0 text-accent-text" /> {c}
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <div className="flex items-center gap-2">
                <Handshake className="h-5 w-5 text-accent-text" />
                <h3 className="font-semibold">{t.transparence.engagementsTitre}</h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {t.transparence.engagements.map((e) => (
                  <li key={e} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" /> {e}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-2">
                <UserRound className="h-5 w-5 text-accent-text" />
                <h3 className="font-semibold">{t.transparence.quiTitre}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.transparence.qui}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                {t.transparence.contact}{" "}
                <a
                  href="mailto:contact@nyctale.fr"
                  className="text-accent-text underline underline-offset-4"
                >
                  contact@nyctale.fr
                </a>
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* PRO / DEPANNEURS : le detail est sur /pro, l'accueil reste pour les particuliers */}
      <section id="pro" className="py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
            <Wrench className="h-3.5 w-3.5" /> {t.pro.badge}
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">{t.pro.titre}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">{t.pro.texte}</p>
          <Link to="/pro" className="mt-8 inline-block">
            <Button size="lg" className="gap-2">
              {t.pro.cta} <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* TARIFS */}
      <section id="tarifs" className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">{t.tarifsTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            {t.tarifsSubtitle}
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Card className="p-6">
              <h3 className="text-lg font-semibold">{t.tarifs.free.titre}</h3>
              <p className="mt-1 text-3xl font-bold">{t.tarifs.free.prix}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.tarifs.free.sous}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {t.tarifs.free.pts.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent-text" /> {pt}
                  </li>
                ))}
              </ul>
              <a href="#telecharger" className="mt-6 block">
                <Button variant="outline" className="w-full">
                  {t.tarifs.acheterGratuit}
                </Button>
              </a>
            </Card>
            <Card className="relative border-primary p-6 shadow-lg shadow-primary/5">
              <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-accent-text">
                {lang === "fr" ? "Recommandé" : "Recommended"}
              </div>
              <h3 className="text-lg font-semibold">{t.tarifs.mid.titre}</h3>
              <p className="mt-1 text-3xl font-bold">{t.tarifs.mid.prix}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.tarifs.mid.sous}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {t.tarifs.mid.pts.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent-text" /> {pt}
                  </li>
                ))}
              </ul>
              <a
                href={CHECKOUT.reparation}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block"
                onClick={() => trackAchat("reparation")}
              >
                <Button className="w-full">{t.tarifs.acheterComplete}</Button>
              </a>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                {t.tarifs.mid.ancrage}
              </p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-accent-text" />
                <h3 className="text-lg font-semibold">{t.tarifs.pro.titre}</h3>
              </div>
              <p className="mt-1 text-3xl font-bold">{t.tarifs.pro.prix}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.tarifs.pro.sous}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {t.tarifs.pro.pts.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent-text" /> {pt}
                  </li>
                ))}
              </ul>
              <a
                href={CHECKOUT.pro}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block"
                onClick={() => trackAchat("pro")}
              >
                <Button variant="outline" className="w-full">
                  {t.tarifs.acheter}
                </Button>
              </a>
              <a
                href="https://github.com/WgeorgeAssistantIA/nyctale-downloads/releases/download/v1.0.8/Nyctale-Portable-1.0.8.zip"
                className="mt-2 block py-2 text-center text-xs text-muted-foreground underline hover:text-foreground"
                onClick={trackPortableDownload}
              >
                {t.tarifs.pro.portable}
              </a>
              <Link
                to="/pro"
                className="mt-1 block py-2 text-center text-xs text-muted-foreground underline hover:text-foreground"
              >
                {t.tarifs.pro.enSavoirPlus}
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">{t.faqTitle}</h2>
          <Accordion
            type="single"
            collapsible
            className="mt-10"
            onValueChange={(v) => v && suivre("faq_ouverte", { page: "/", question: v, lang })}
          >
            {t.faq.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-left text-base">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.r}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* TELECHARGEMENT */}
      <section id="telecharger" className="border-t border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <Activity className="mx-auto h-10 w-10 text-accent-text" />
          <h2 className="mt-4 text-3xl font-bold tracking-tight">{t.telecharger.titre}</h2>
          <p className="mt-3 text-muted-foreground">{t.telecharger.sous}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackStoreDownload("section_telecharger")}
            >
              <Button size="lg" className="gap-2">
                {t.telecharger.cta} <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <div className="inline-flex">
              <a href={EXE_URL} onClick={() => handleExeDownload("section_telecharger_exe")}>
                <Button size="lg" variant="outline">
                  {t.telecharger.exe}
                </Button>
              </a>
            </div>
          </div>
          <p className="mx-auto mt-4 max-w-md text-xs text-muted-foreground">
            {t.telecharger.store}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://github.com/WgeorgeAssistantIA/nyctale-downloads/releases/download/v1.0.2/Nyctale-x86_64.AppImage"
              onClick={() => trackDownload("section_telecharger_linux_appimage")}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-5 py-2.5 text-sm font-semibold transition hover:border-primary/40 hover:bg-card"
            >
              <Terminal className="h-4 w-4" /> {t.telecharger.linuxAppImage}
            </a>
            <a
              href="https://github.com/WgeorgeAssistantIA/nyctale-downloads/releases/download/v1.0.2/Nyctale-1.0.2-linux-x86_64.tar.gz"
              onClick={() => trackDownload("section_telecharger_linux_tar")}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-5 py-2.5 text-sm font-semibold transition hover:border-primary/40 hover:bg-card"
            >
              <Package className="h-4 w-4" /> {t.telecharger.linuxTar}
            </a>
          </div>
          <a
            href="https://nyctale-pc-diagnostic-tool.en.uptodown.com/windows"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs text-muted-foreground underline hover:text-foreground"
          >
            {t.telecharger.uptodown}
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <img src="/nyctale_logo_72.webp" width={72} height={72} alt="Nyctale" className="h-6 w-6 rounded" />
            <span>{t.footer.tagline}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/pro" className="inline-block py-2 hover:text-foreground transition-colors">
              Nyctale Pro
            </Link>
            <Link to="/diagnostic-crash-pc" className="inline-block py-2 hover:text-foreground transition-colors">
              {lang === "fr" ? "Diagnostic Crash & Écran Bleu" : "PC Crash & BSOD Diagnostic"}
            </Link>
            <Link to="/blog" className="inline-block py-2 hover:text-foreground transition-colors">
              {t.nav.blog}
            </Link>
            <Link to="/terms" className="inline-block py-2 hover:text-foreground transition-colors">
              {t.footer.terms}
            </Link>
            <Link to="/legal" className="inline-block py-2 hover:text-foreground transition-colors">
              {t.footer.legal}
            </Link>
            <Link to="/privacy" className="inline-block py-2 hover:text-foreground transition-colors">
              {t.footer.privacy}
            </Link>
            <a
              href="mailto:contact@nyctale.fr"
              className="inline-block py-2 hover:text-foreground transition-colors"
            >
              {t.footer.contact}
            </a>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-5xl px-6 text-center text-xs text-muted-foreground">
          <a
            href="https://www.lafabriknumerique.fr"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCrossLink("lafabriknumerique")}
            className="underline transition-colors hover:text-foreground"
          >
            {t.footer.madeBy}
          </a>
          {" · "}
          <a
            href="https://voxcutpro.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCrossLink("voxcut")}
            className="underline transition-colors hover:text-foreground"
          >
            {t.footer.voxcut}
          </a>
          {" · "}
          <a
            href="https://inoneshot.fr"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCrossLink("inoneshot")}
            className="underline transition-colors hover:text-foreground"
          >
            InOneShot
          </a>
          {" · "}
          <a
            href="https://vectorpop.fr"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCrossLink("vectorpop")}
            className="underline transition-colors hover:text-foreground"
          >
            VectorPop
          </a>
          {" · "}
          <a
            href="https://votreassistantia.fr"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCrossLink("votreassistantia")}
            className="underline transition-colors hover:text-foreground"
          >
            VotreAssistantIA
          </a>
          {" · "}
          <a
            href="https://www.vidscope.fr"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCrossLink("vidscope")}
            className="underline transition-colors hover:text-foreground"
          >
            VidScope
          </a>
        </div>
        <div className="mt-6 flex justify-center">
          <a
            href="https://fazier.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fazier"
          >
            <img
              src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light"
              alt="Launched on Fazier" width={103} height={44}
              className="h-10 w-auto"
              loading="lazy"
            />
          </a>
        </div>
      </footer>
      <SmartScreenDialog open={showSmartScreen} onOpenChange={setShowSmartScreen} lang={lang} />
      <VideoDialog
        open={showVideoDemo}
        onOpenChange={setShowVideoDemo}
        videoSrc={`/video/nyctale-presentation-${lang}.mp4`}
        subtitleSrc={`/video/nyctale-presentation-${lang}.vtt`}
        poster="/video/poster-presentation.webp"
        title={t.videoModal.title}
        subtitle={t.videoModal.subtitle}
        lang={lang}
      />
    </main>
  );
}
