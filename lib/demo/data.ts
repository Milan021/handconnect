// Données fictives de la démo V2 (Option A — avant branchement Supabase).
// Positionnement : joueuses/joueurs professionnels ↔ clubs (transferts).

export type AvatarTone = "blue" | "cyan" | "orange" | "green" | "gold" | "ghost";

export const avatarGradients: Record<AvatarTone, string> = {
  blue: "linear-gradient(135deg,#2E6BF0,#12264A)",
  cyan: "linear-gradient(135deg,#3AD8F0,#0E3A45)",
  orange: "linear-gradient(135deg,#FF7A45,#4A2312)",
  green: "linear-gradient(135deg,#34D399,#0C3325)",
  gold: "linear-gradient(135deg,#F2C14E,#4A3512)",
  ghost: "rgba(255,255,255,.08)",
};

/* ── Joueur pro ─────────────────────────────────────────── */

export interface CareerStep {
  club: string;
  period: string;
  detail: string;
  current?: boolean;
}

export const player = {
  firstName: "Kylian",
  name: "Kylian Martin",
  shortName: "Kylian M.",
  initials: "KM",
  position: "Arrière droit",
  positionShort: "ARD",
  foot: "Droitier",
  height: "1,90 m",
  age: "24 ans",
  level: "Proligue",
  club: "Saran HB",
  clubShort: "SHB",
  league: "Proligue",
  leagueShort: "Proligue",
  note: 82,
  status: "Fin de contrat",
  profileCompletion: 80,
  nextStep: "ajoute ta vidéo de jeu",
  nextStepXp: "+80 XP",
  stats: [
    { label: "VIT", value: 86 },
    { label: "TIR", value: 84 },
    { label: "PAS", value: 78 },
    { label: "PHY", value: 79 },
    { label: "DEF", value: 68 },
    { label: "EXP", value: 77 },
  ],
  season: {
    matchs: 22,
    buts: 87,
    reussite: 71,
    forme: "+4",
    septM: "12/15",
    equipe: "4ᵉ",
  },
  strengths: ["Tir à 9 mètres", "Contre-attaque", "1c1 extérieur", "Jeu aérien"],
  improvements: ["Main gauche", "Défense positionnelle"],
  availabilities: { evenings: ["Mardi", "Jeudi"], weekend: true },
  requirements: {
    housing: "T2 fourni",
    salary: "2 500 – 4 000 € / mois",
    job: "Logistique · compatible entraînements",
  },
  career: [
    {
      club: "Saran HB",
      period: "2024 → …",
      detail: "Proligue · 22 matchs, 87 buts",
      current: true,
    },
    {
      club: "Martigues HB",
      period: "2021 → 2024",
      detail: "N1 · 68 matchs, 214 buts",
    },
    {
      club: "AS Villeurbanne",
      period: "2018 → 2021",
      detail: "N3 espoirs · formé au club",
    },
  ] as CareerStep[],
  insight:
    "Les arrières droits passés par la Proligue signent en LNH en 1,8 an en moyenne. Ton profil est dans la fourchette haute.",
  recommendations: [
    {
      initials: "SR",
      tone: "gold" as AvatarTone,
      author: "S. Rousseau",
      role: "Coach",
      roleTone: "gold" as const,
      club: "Chambéry SH",
      text: "Un arrière droit complet, dans le top 3 de la division au tir à 9 mètres. Fiable dans les moments chauds.",
      date: "oct. 2026",
    },
    {
      initials: "PM",
      tone: "blue" as AvatarTone,
      author: "P. Meyer",
      role: "Président",
      roleTone: "orange" as const,
      club: "Saran HB",
      text: "Un joueur professionnel dans sa préparation comme dans son attitude. Il a porté notre projet cette saison.",
      date: "sept. 2026",
    },
    {
      initials: "TB",
      tone: "cyan" as AvatarTone,
      author: "T. Benali",
      role: "Coéquipier",
      roleTone: "cyan" as const,
      club: "Saran HB",
      text: "Le coéquipier que tout le monde veut dans le vestiaire. Toujours le premier à l'entraînement.",
      date: "sept. 2026",
    },
  ],
};

/* ── Matching / annonces ────────────────────────────────── */

export interface MatchSuggestion {
  clubShort: string;
  tone: AvatarTone;
  title: string;
  detail: string;
  perk: string;
  score: number;
  ringColor: string;
}

export const suggestions: MatchSuggestion[] = [
  {
    clubShort: "USAM",
    tone: "blue",
    title: "USAM Nîmes — Équipe pro",
    detail: "Arrière droit · Proligue",
    perk: "Contrat pro possible",
    score: 92,
    ringColor: "#3AD8F0",
  },
  {
    clubShort: "FEN",
    tone: "orange",
    title: "Fenix Toulouse — Effectif pro",
    detail: "Arrière droit · Proligue",
    perk: "Logement + staff",
    score: 84,
    ringColor: "#2E6BF0",
  },
];

export interface DemoAnnonce {
  clubShort: string;
  tone: AvatarTone;
  title: string;
  level: string;
  place: string;
  score: number;
  ringColor: string;
  perks: { label: string; tone: "green" | "cyan" | "gold" }[];
  reactive?: string;
  matchRequirements?: string[];
}

export const annoncesPlaces: DemoAnnonce[] = [
  {
    clubShort: "USAM",
    tone: "blue",
    title: "Arrière droit — Équipe pro",
    level: "Proligue",
    place: "USAM Nîmes · Nîmes · 54 km",
    score: 92,
    ringColor: "#3AD8F0",
    perks: [
      { label: "Contrat pro", tone: "green" },
      { label: "Logement", tone: "green" },
      { label: "Indemnités déplacements", tone: "cyan" },
    ],
    reactive: "Club réactif · répond < 48 h",
    matchRequirements: ["Logement T2", "Emploi logistique", "Salaire dans ta fourchette"],
  },
  {
    clubShort: "FEN",
    tone: "orange",
    title: "Ailier gauche — Effectif pro",
    level: "Proligue",
    place: "Fenix Toulouse · Toulouse (260 km)",
    score: 84,
    ringColor: "#2E6BF0",
    perks: [
      { label: "Contrat pro", tone: "green" },
      { label: "Préparation physique dédiée", tone: "cyan" },
    ],
  },
];

export const annonceEmploi = {
  companyShort: "FM",
  title: "Alternance data sport — reconversion",
  company: "FM Logistic · partenaire reconversion",
  perks: ["Compatible entraînements", "Week-ends matchs OK"],
};

/* ── Pipeline club ──────────────────────────────────────── */

export interface PipelineCard {
  initials: string;
  tone: AvatarTone;
  name: string;
  detail: string;
  note?: { text: string; tone: "cyan" | "gold" | "green" | "muted" };
  highlighted?: boolean;
}

export interface PipelineColumn {
  label: string;
  count: number;
  countColor: string;
  tint: string;
  border: string;
  cards: PipelineCard[];
  more?: string;
}

export const pipeline: PipelineColumn[] = [
  {
    label: "Contacté",
    count: 3,
    countColor: "rgba(11,21,38,.45)",
    tint: "rgba(13,30,58,.04)",
    border: "rgba(13,30,58,.10)",
    cards: [
      {
        initials: "KM",
        tone: "cyan",
        name: "Kylian M.",
        detail: "ARD · Proligue · compat 92",
        note: { text: "Répondu il y a 2 h", tone: "muted" },
      },
      {
        initials: "TB",
        tone: "blue",
        name: "Théo B.",
        detail: "ARG · N1 · compat 81",
        note: { text: "Envoyé il y a 1 j — sans réponse", tone: "muted" },
      },
    ],
    more: "Voir les 12 joueurs suggérés",
  },
  {
    label: "Discussion",
    count: 2,
    countColor: "#0E7490",
    tint: "rgba(14,116,144,.06)",
    border: "rgba(14,116,144,.22)",
    cards: [
      {
        initials: "SL",
        tone: "gold",
        name: "Sofiane L.",
        detail: "DC · Proligue · compat 88",
        note: { text: "Créneau d'essai proposé : jeu. 20 h", tone: "cyan" },
        highlighted: true,
      },
      {
        initials: "MD",
        tone: "green",
        name: "Mathis D.",
        detail: "GB · N1 · compat 77",
        note: { text: "Question sur le logement", tone: "muted" },
      },
    ],
  },
  {
    label: "Essai",
    count: 2,
    countColor: "#B8892B",
    tint: "rgba(184,137,43,.07)",
    border: "rgba(184,137,43,.28)",
    cards: [
      {
        initials: "RA",
        tone: "orange",
        name: "Rayan A.",
        detail: "AIL · LNH · compat 90",
        note: { text: "Essai confirmé — rappel auto J-1", tone: "gold" },
        highlighted: true,
      },
      {
        initials: "LP",
        tone: "cyan",
        name: "Lucas P.",
        detail: "PV · Proligue · compat 74",
        note: { text: "Essai passé — debrief à faire", tone: "muted" },
      },
    ],
  },
  {
    label: "Signé",
    count: 1,
    countColor: "#059669",
    tint: "rgba(5,150,105,.06)",
    border: "rgba(5,150,105,.25)",
    cards: [
      {
        initials: "EW",
        tone: "green",
        name: "Enzo W.",
        detail: "ARD · Proligue · signé le 28/10",
        note: { text: "+200 XP · badge « Recrue »", tone: "green" },
        highlighted: true,
      },
    ],
  },
];

export const clubAlert = {
  title: "J-{days} avant le mercato",
  bold: "3 arrières droits",
  body: "susceptibles de bouger dans ta zone. C'est le moment de les contacter.",
};

export const clubBadge = {
  title: "Label « Club réactif » débloqué",
  body: "Tu réponds en 6 h en moyenne — visible sur tes annonces.",
};

/* ── Mes transferts (côté joueur) ───────────────────────── */

export const STAGES = ["Contacté", "Discussion", "Essai", "Signé"] as const;

export interface Application {
  club: string;
  clubShort: string;
  tone: AvatarTone;
  poste: string;
  level: string;
  stage: number; // index dans STAGES
  lastEvent: string;
  lastEventTone: "cyan" | "gold" | "green" | "muted";
  updated: string;
}

export const myApplications: Application[] = [
  {
    club: "USAM Nîmes",
    clubShort: "USAM",
    tone: "blue",
    poste: "Arrière droit",
    level: "Proligue",
    stage: 1,
    lastEvent: "Créneau d'essai proposé : jeu. 20 h",
    lastEventTone: "cyan",
    updated: "il y a 2 h",
  },
  {
    club: "Fenix Toulouse",
    clubShort: "FEN",
    tone: "orange",
    poste: "Arrière droit",
    level: "Proligue",
    stage: 0,
    lastEvent: "Candidature vue par le club",
    lastEventTone: "muted",
    updated: "il y a 1 j",
  },
  {
    club: "Chambéry SH",
    clubShort: "CHB",
    tone: "green",
    poste: "Arrière droit",
    level: "LNH",
    stage: 2,
    lastEvent: "Essai confirmé — rappel auto J-1",
    lastEventTone: "gold",
    updated: "il y a 3 j",
  },
];

/* ── Activité (fil du joueur) ───────────────────────────── */

export const activity = [
  { icon: "eye", text: "USAM Nîmes a vu ta carte", time: "il y a 2 h", tone: "cyan" as const },
  { icon: "mail", text: "Fenix Toulouse t'a contacté", time: "il y a 5 h", tone: "orange" as const },
  { icon: "check", text: "Ta candidature Chambéry SH a été vue", time: "hier", tone: "green" as const },
  { icon: "zap", text: "Nouvelle annonce à ton poste : Chambéry SH (LNH)", time: "hier", tone: "gold" as const },
];

/* ── Joueurs suggérés (côté club) ───────────────────────── */

export const suggestedPlayers = [
  { initials: "KM", tone: "cyan" as AvatarTone, name: "Kylian M.", detail: "ARD · Proligue", score: 92 },
  { initials: "RA", tone: "orange" as AvatarTone, name: "Rayan A.", detail: "AIL · LNH", score: 90 },
  { initials: "SL", tone: "gold" as AvatarTone, name: "Sofiane L.", detail: "DC · Proligue", score: 88 },
  { initials: "TB", tone: "blue" as AvatarTone, name: "Théo B.", detail: "ARG · N1", score: 81 },
];

/* ── Messagerie ─────────────────────────────────────────── */

export interface Conversation {
  id: string;
  club: string;
  contact: string;
  clubShort: string;
  tone: AvatarTone;
  lastMessage: string;
  time: string;
  unread: number;
  context: string;
}

export const conversations: Conversation[] = [
  {
    id: "usam",
    club: "USAM Nîmes",
    contact: "Marc T. · Dir. sportif",
    clubShort: "USAM",
    tone: "blue",
    lastMessage: "Parfait, on vous attend jeudi 20 h pour l'essai.",
    time: "12 min",
    unread: 2,
    context: "Discussion · compat 92",
  },
  {
    id: "chambery",
    club: "Chambéry SH",
    contact: "S. Rousseau · Coach",
    clubShort: "CHB",
    tone: "green",
    lastMessage: "L'essai est confirmé mardi. Le rappel auto est programmé.",
    time: "3 h",
    unread: 0,
    context: "Essai · LNH",
  },
  {
    id: "fenix",
    club: "Fenix Toulouse",
    contact: "Cellule recrutement",
    clubShort: "FEN",
    tone: "orange",
    lastMessage: "Votre profil correspond à notre recherche d'arrière droit.",
    time: "hier",
    unread: 1,
    context: "Contacté · compat 84",
  },
];

export interface ThreadMessage {
  from: "me" | "club";
  text: string;
  time: string;
}

const defaultThread: ThreadMessage[] = [
  { from: "club", text: "Bonjour Kylian, votre profil correspond à notre recherche. Échangeons ?", time: "09:12" },
  { from: "me", text: "Bonjour, avec plaisir — je suis ouvert aux opportunités.", time: "09:47" },
];

export const threadMessages: Record<string, ThreadMessage[]> = {
  usam: [
    { from: "club", text: "Bonjour Kylian, votre carte a retenu toute notre attention. Vous êtes toujours ouvert aux opportunités ?", time: "09:12" },
    { from: "me", text: "Bonjour, oui tout à fait — surtout pour un projet Proligue comme le vôtre.", time: "09:47" },
    { from: "club", text: "Parfait. Notre staff aimerait vous voir à l'essai. Jeudi 20 h au Palais des sports, ça vous va ?", time: "10:05" },
    { from: "me", text: "Jeudi 20 h c'est noté, je serai là.", time: "10:11" },
    { from: "club", text: "Parfait, on vous attend jeudi 20 h pour l'essai.", time: "10:12" },
  ],
  chambery: [
    { from: "club", text: "Bonjour, suite à l'essai de mardi, le staff est unanime : on veut avancer.", time: "14:02" },
    { from: "me", text: "Excellente nouvelle, je suis très intéressé par le projet LNH.", time: "14:20" },
    { from: "club", text: "L'essai est confirmé mardi. Le rappel auto est programmé.", time: "14:25" },
  ],
};

export function getThread(id: string): ThreadMessage[] {
  return threadMessages[id] ?? defaultThread;
}

/* ── Onboarding ─────────────────────────────────────────── */

export const onboardingSteps = [
  { id: "poste", title: "Ton poste", xp: 50 },
  { id: "caracteristiques", title: "Tes caractéristiques", xp: 50 },
  { id: "carriere", title: "Ta carrière", xp: 80 },
  { id: "dispos", title: "Tes disponibilités", xp: 50 },
  { id: "video", title: "Ta vidéo de jeu", xp: 80 },
] as const;

/* ── Espace Agent (prospection clubs) ───────────────────── */

export interface ProspectCard {
  id: string;
  name: string;
  city: string;
  level: string;
  note: string;
  tone: AvatarTone;
}

export interface ProspectColumn {
  label: string;
  countColor: string;
  tint: string;
  border: string;
  cards: ProspectCard[];
}

export const agentPipeline: ProspectColumn[] = [
  {
    label: "À démarcher",
    countColor: "rgba(11,21,38,.45)",
    tint: "rgba(13,30,58,.04)",
    border: "rgba(13,30,58,.10)",
    cards: [
      { id: "caen", name: "Caen HB", city: "Caen (14)", level: "N1", note: "Identifié via la Ligue — président à contacter", tone: "blue" },
      { id: "nice", name: "OGC Nice HB", city: "Nice (06)", level: "N1", note: "Club en croissance, effectif jeune", tone: "cyan" },
      { id: "beziers", name: "Béziers HB", city: "Béziers (34)", level: "N2", note: "Cherche un arrière gauche (info Ligue)", tone: "orange" },
    ],
  },
  {
    label: "Contacté",
    countColor: "#0E7490",
    tint: "rgba(14,116,144,.06)",
    border: "rgba(14,116,144,.22)",
    cards: [
      { id: "dijon", name: "Dijon HB", city: "Dijon (21)", level: "N1", note: "Président joint — rappeler jeudi 18 h", tone: "green" },
      { id: "troyes", name: "Troyes HB", city: "Troyes (10)", level: "N2", note: "Plaquette envoyée — pas de retour encore", tone: "gold" },
    ],
  },
  {
    label: "En discussion",
    countColor: "#B8892B",
    tint: "rgba(184,137,43,.07)",
    border: "rgba(184,137,43,.28)",
    cards: [
      { id: "poitiers", name: "Poitiers HB", city: "Poitiers (86)", level: "N1", note: "Visite du gymnase prévue mardi", tone: "blue" },
      { id: "martigues", name: "Martigues HB", city: "Martigues (13)", level: "N1", note: "Attend la grille tarifaire club", tone: "cyan" },
    ],
  },
  {
    label: "Onboardé",
    countColor: "#059669",
    tint: "rgba(5,150,105,.06)",
    border: "rgba(5,150,105,.25)",
    cards: [
      { id: "saran", name: "Saran HB", city: "Saran (45)", level: "Proligue", note: "Client fondateur — 2 recherches actives", tone: "green" },
      { id: "chambery", name: "Chambéry SH", city: "Chambéry (73)", level: "LNH", note: "Onboardé le 12/11 — pipeline actif", tone: "gold" },
    ],
  },
];

export interface ProspectDetail {
  id: string;
  name: string;
  city: string;
  level: string;
  venue: string;
  effectif: string;
  budget: string;
  contact: { name: string; role: string; phone: string; email: string };
  fonctionnement: string[];
  historique: { date: string; event: string }[];
}

export const prospectDetails: Record<string, ProspectDetail> = {
  poitiers: {
    id: "poitiers",
    name: "Poitiers HB",
    city: "Poitiers (86)",
    level: "N1",
    venue: "Gymnase Henri-Claude Audy",
    effectif: "22 seniors · 380 licenciés",
    budget: "≈ 450 k€ / an",
    contact: { name: "J. Moreau", role: "Président", phone: "06 12 34 56 78", email: "president@poitiers-hb.fr" },
    fonctionnement: [
      "Entraînements mar. + jeu. 20 h, matchs le samedi",
      "Le président décide seul — réponse sous 48 h",
      "Budget serré mais volonté affichée de monter en Proligue",
      "Sensible à l'argument « emploi » pour attirer les joueurs",
      "Pas de salarié — tout bénévole, peu de temps pour le recrutement",
    ],
    historique: [
      { date: "12/11", event: "Appel découverte — 25 min, très intéressé" },
      { date: "18/11", event: "Plaquette + grille tarifaire envoyées" },
      { date: "25/11", event: "Visite du gymnase confirmée (mardi 19 h)" },
    ],
  },
};

/* ── « Je débarque » — arrivées de joueurs (démo) ──────── */

export const demoArrivals = [
  {
    id: "arr-1",
    initials: "KM",
    tone: "cyan" as AvatarTone,
    name: "Kylian M.",
    position: "Arrière droit",
    level: "Proligue",
    city: "Nîmes (30)",
    arrival: "1er janvier",
    message: "Mutation pro sur Nîmes — je cherche un club + un emploi dans la logistique.",
    needsJob: true,
    needsHousing: true,
    workStatus: "francais_ue",
    time: "il y a 2 h",
  },
  {
    id: "arr-2",
    initials: "SL",
    tone: "gold" as AvatarTone,
    name: "Sofiane L.",
    position: "Demi-centre",
    level: "N1",
    city: "Lyon (69)",
    arrival: "flexible",
    message: "Retour en région lyonnaise, ouvert aux projets ambitieux.",
    needsJob: false,
    needsHousing: false,
    workStatus: "francais_ue",
    time: "il y a 5 h",
  },
  {
    id: "arr-3",
    initials: "MD",
    tone: "green" as AvatarTone,
    name: "Mathis D.",
    position: "Gardien",
    level: "N2",
    city: "Grenoble (38)",
    arrival: "15 janvier",
    message: "Arrivée mi-janvier avec ma compagne — logement + emploi seraient un vrai plus.",
    needsJob: true,
    needsHousing: true,
    workStatus: "titre_sejour",
    time: "hier",
  },
];

/* ── Matchs amicaux & tournois (démo) ───────────────────── */

export const demoFriendlies = [
  {
    id: "fm-1",
    club: "USAM Nîmes",
    clubShort: "USAM",
    tone: "blue" as AvatarTone,
    date: "Sam. 17 janv.",
    city: "Nîmes (30)",
    level: "Proligue",
    homeAway: "Domicile",
    note: "Match de reprise — cherchons un adversaire de niveau Proligue/N1.",
  },
  {
    id: "fm-2",
    club: "Chambéry SH",
    clubShort: "CHB",
    tone: "green" as AvatarTone,
    date: "Sam. 24 janv.",
    city: "Chambéry (73)",
    level: "LNH",
    homeAway: "Déplacement",
    note: "On se déplace — adversaire entre Lyon et Grenoble idéalement.",
  },
];

export const demoTournaments = [
  {
    id: "tn-1",
    name: "Tournoi de préparation de Saran",
    organizer: "Saran HB",
    organizerShort: "SHB",
    tone: "blue" as AvatarTone,
    dates: "24 – 25 janv.",
    city: "Saran (45)",
    teams: 12,
    maxTeams: 16,
    entryFee: 80,
    refereeFee: 50,
    format: "Poules + finale",
    level: "Proligue · N1 · N2",
    busShare: { clubs: 3, savedPerClub: 220 },
  },
  {
    id: "tn-2",
    name: "Challenge de l'AURA féminine",
    organizer: "Bron Handball",
    organizerShort: "BH",
    tone: "orange" as AvatarTone,
    dates: "31 janv.",
    city: "Bron (69)",
    teams: 8,
    maxTeams: 8,
    entryFee: 60,
    refereeFee: 40,
    format: "Poules",
    level: "D2F · N1F",
    busShare: null,
  },
];

export const demoBusShare = {
  id: "bs-1",
  tournament: "Tournoi de préparation de Saran",
  date: "Sam. 24 janv. · 7 h 30",
  departure: "Lyon (69)",
  destination: "Saran (45)",
  totalSeats: 50,
  seatsTaken: 34,
  estimatedCost: 660,
  clubs: ["Bron Handball", "Villeurbanne HB", "Meyzieu HB"],
};

/* ── Mercato ────────────────────────────────────────────── */

export const mercato = {
  edition: "2027",
  league: "Proligue · LNH",
  // Fenêtre : ouverture 1er mai → date butoire 30 juin, 23 h 59
  openingIso: "2027-05-01T00:00:00",
  deadlineIso: "2027-06-30T23:59:59",
  playersMoved: 214,
  challenge: {
    title: "Boucle ton recrutement avant le 30 juin",
    progress: 3,
    total: 4,
    xp: "+300 XP",
    reward: "Récompense : profil mis en avant pendant tout le mois de juillet.",
  },
  movements: [
    {
      initials: "KM",
      tone: "cyan" as AvatarTone,
      player: "Kylian M.",
      to: "USAM Nîmes",
      detail: "Arrière droit · Proligue · il y a 2 h",
      status: "Signé",
      statusTone: "green" as const,
    },
    {
      initials: "SL",
      tone: "blue" as AvatarTone,
      player: "Sofiane L.",
      to: "Saran HB",
      detail: "Demi-centre · Proligue · il y a 5 h",
      status: "Essai",
      statusTone: "cyan" as const,
    },
    {
      initials: "MD",
      tone: "gold" as AvatarTone,
      player: "Mathis D.",
      to: "Fenix Toulouse",
      detail: "Gardien · N1 · hier",
      status: "Signé",
      statusTone: "green" as const,
    },
  ],
  awards:
    "« Recrue de l'année » par division — votes ouverts le 1ᵉʳ juillet.",
};

/* ── Club ───────────────────────────────────────────────── */

export const club = {
  name: "Saran HB",
  short: "SHB",
  league: "Proligue",
  leagueShort: "Proligue",
  city: "Saran (45)",
  venue: "Palais des sports de Saran",
  presentation:
    "Club professionnel en Proligue, objectif montée LNH en 2 saisons. Effectif jeune et staff complet : préparateur physique, kiné, analyste vidéo. Structure reconnue pour faire progresser les joueurs vers le plus haut niveau.",
  strengths: ["Contrats pro", "Staff complet", "Préparation physique", "Projection LNH"],
  searches: [
    { title: "Arrière droit — Équipe pro", level: "Proligue", urgent: true },
    { title: "Ailier gauche — Effectif pro", level: "Proligue", urgent: false },
  ],
  partners: [
    {
      short: "FM",
      title: "Alternance data sport — reconversion",
      detail: "FM Logistic · partenaire reconversion",
      perks: ["Compatible entraînements", "Week-ends matchs OK"],
    },
  ],
};
