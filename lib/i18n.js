"use client";

import { createContext, useContext, useEffect, useState } from "react";

/* ── Dictionnaire FR / EN ─────────────────────────────────
   On ajoute les clés au fur et à mesure. t("clé") renvoie la
   traduction dans la langue active (fallback FR si absente). */
export const translations = {
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.jobs": "Emploi",
    "nav.pricing": "Tarifs",
    "nav.demo": "Démo",
    "nav.login": "Connexion",
    "nav.signup": "Créer mon profil",
    "nav.how": "Comment ça marche",
    "nav.mercato": "Mercato",
    "nav.reconversion": "Reconversion",
    "nav.faq": "Questions",

    // Landing — hero
    "hero.badge": "La plateforme des transferts du handball français",
    "hero.title.1": "Le handball",
    "hero.title.2": "a son",
    "hero.title.network": "réseau",
    "hero.intro": "Dites-nous qui vous êtes, on vous montre ce que vous y gagnez :",
    "hero.role.player": "Joueuse / joueur",
    "hero.role.club": "Club",
    "hero.pitch.player": "Montre ton niveau aux clubs qui recrutent à ton poste, et reçois leurs propositions directement.",
    "hero.pitch.club": "Trouvez le bon profil pour chaque poste, sans tableur ni bouche-à-oreille, et contactez-le en direct.",
    "hero.cta": "Créer mon profil gratuitement",
    "hero.cta.club": "Publier un besoin gratuitement",
    "hero.how": "Voir comment ça marche",
    "hero.reassure": "Gratuit pour commencer · Sans engagement · 3 minutes",
    "hero.point1.player": "Un profil vérifié, mis à jour après chaque match",
    "hero.point2.player": "Des alertes dès qu'un club cherche ton poste",
    "hero.point3.player": "Ta reconversion préparée dès maintenant",
    "hero.point1.club": "Des profils vérifiés par leur club ou entraîneur",
    "hero.point2.club": "Le matching par poste, niveau et région",
    "hero.point3.club": "La messagerie intégrée, sans tableur",

    // Landing — stats
    "stats.players": "joueuses et joueurs inscrits",
    "stats.clubs": "clubs présents",
    "stats.matches": "mises en relation réussies",
    "stats.response": "pour une première réponse",

    // Landing — comment ça marche
    "how.eyebrow": "Comment ça marche",
    "how.title": "Trois étapes, pas une de plus",

    // Landing — CTA final
    "cta.title.1": "Prêt à entrer",
    "cta.title.2": "sur le terrain ?",
    "cta.subtitle": "Laissez votre e-mail, on vous guide pour la suite. Gratuit et sans engagement.",
    "cta.iam": "Je suis",
    "cta.email": "Votre e-mail",

    // Landing — footer
    "footer.tagline": "Le réseau du handball français",

    // Auth
    "auth.login": "Se connecter",
    "auth.email": "Email",
    "auth.password": "Mot de passe",
    "auth.forgot": "Mot de passe oublié ?",
    "auth.noAccount": "Pas encore de compte ?",
    "auth.createFree": "Créer mon profil gratuitement",
    "auth.loginSubtitle": "La plateforme des transferts du handball — joueuses, joueurs pro et clubs.",
  },
  en: {
    "nav.home": "Home",
    "nav.jobs": "Jobs",
    "nav.pricing": "Pricing",
    "nav.demo": "Demo",
    "nav.login": "Log in",
    "nav.signup": "Create my profile",
    "nav.how": "How it works",
    "nav.mercato": "Transfer window",
    "nav.reconversion": "Career change",
    "nav.faq": "FAQ",

    "hero.badge": "The French handball transfer platform",
    "hero.title.1": "Handball",
    "hero.title.2": "has its",
    "hero.title.network": "network",
    "hero.intro": "Tell us who you are, we'll show you what you gain:",
    "hero.role.player": "Player",
    "hero.role.club": "Club",
    "hero.pitch.player": "Show your level to clubs recruiting in your position, and receive their offers directly.",
    "hero.pitch.club": "Find the right profile for every position, no spreadsheets or word of mouth, and contact them directly.",
    "hero.cta": "Create my free profile",
    "hero.cta.club": "Post a need for free",
    "hero.how": "See how it works",
    "hero.reassure": "Free to start · No commitment · 3 minutes",
    "hero.point1.player": "A verified profile, updated after every match",
    "hero.point2.player": "Alerts as soon as a club looks for your position",
    "hero.point3.player": "Your career change prepared from now",
    "hero.point1.club": "Profiles verified by their club or coach",
    "hero.point2.club": "Matching by position, level and region",
    "hero.point3.club": "Built-in messaging, no spreadsheets",

    "stats.players": "registered players",
    "stats.clubs": "clubs on board",
    "stats.matches": "successful connections",
    "stats.response": "for a first reply",

    "how.eyebrow": "How it works",
    "how.title": "Three steps, no more",

    "cta.title.1": "Ready to step",
    "cta.title.2": "onto the court?",
    "cta.subtitle": "Leave your email, we'll guide you through the next steps. Free, no commitment.",
    "cta.iam": "I am",
    "cta.email": "Your email",

    "footer.tagline": "The French handball network",

    "auth.login": "Log in",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.forgot": "Forgot password?",
    "auth.noAccount": "No account yet?",
    "auth.createFree": "Create my free profile",
    "auth.loginSubtitle": "The handball transfer platform — players and clubs.",
  },
};

const LanguageContext = createContext(
  /** @type {{ lang: string, setLang: (l: string) => void, t: (k: string) => string }} */ ({
    lang: "fr",
    setLang: () => {},
    t: (k) => k,
  })
);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("fr");

  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("hc-lang");
    if (saved === "en" || saved === "fr") setLangState(saved);
  }, []);

  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem("hc-lang", l);
      document.documentElement.lang = l;
    } catch (e) {}
  };

  const t = (key) => translations[lang]?.[key] ?? translations.fr[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
