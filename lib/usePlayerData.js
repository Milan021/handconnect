"use client";

import { useEffect, useState } from "react";
import { getSessionUser, loadPlayerProfile, loadIdentity, computeCompletion } from "@/lib/playerProfile";
import { player as demoPlayer } from "@/lib/demo/data";

/**
 * Charge les données du joueur connecté (profil sportif + identité + carrière).
 * - mode "real"  : un utilisateur est connecté → SES données (même si vides)
 * - mode "demo"  : pas connecté → les données de démonstration (vitrine)
 */
export function usePlayerData() {
  const [state, setState] = useState({
    mode: "loading", // loading | demo | real
    user: null,
    identity: null,
    profile: null,
    career: [],
    completion: 0,
  });

  useEffect(() => {
    (async () => {
      const user = await getSessionUser();
      if (!user) {
        setState((s) => ({ ...s, mode: "demo" }));
        return;
      }
      try {
        const [identity, { profile, career }] = await Promise.all([
          loadIdentity(user.id),
          loadPlayerProfile(user.id),
        ]);
        setState({
          mode: "real",
          user,
          identity,
          profile,
          career: career || [],
          completion: computeCompletion(profile || {}, career || []),
        });
      } catch (e) {
        console.error(e);
        setState((s) => ({ ...s, mode: "real", user }));
      }
    })();
  }, []);

  return state;
}

/** Initiales à partir d'un prénom + nom. */
export function initialsOf(identity, email) {
  const i = ((identity?.first_name?.[0] || "") + (identity?.last_name?.[0] || "")).toUpperCase();
  return i || (email ? email[0].toUpperCase() : "?");
}

/** Nom affiché. */
export function nameOf(identity, email) {
  return [identity?.first_name, identity?.last_name].filter(Boolean).join(" ") || email || "Joueur";
}

/** Adapte le profil réel au format d'affichage de la carte. */
export function toCardPlayer(state) {
  if (state.mode !== "real") return { ...demoPlayer, isEmpty: false };
  const p = state.profile || {};
  const id = state.identity || {};
  const posLabel = {
    GB: "Gardien", ARG: "Arrière gauche", ARD: "Arrière droit", DC: "Demi-centre",
    ALG: "Ailier gauche", AID: "Ailier droit", PIV: "Pivot",
  };
  return {
    firstName: id.first_name || "Joueur",
    name: nameOf(id, state.user?.email),
    shortName: id.first_name ? `${id.first_name[0]}. ${id.last_name || ""}`.trim() : "Joueur",
    initials: initialsOf(id, state.user?.email),
    position: posLabel[p.position] || "Poste à définir",
    foot: p.foot === "gaucher" ? "Gaucher" : p.foot === "droitier" ? "Droitier" : "—",
    height: p.height_cm ? `${(p.height_cm / 100).toFixed(2).replace(".", ",")} m` : "—",
    age: "—",
    city: id.city || "",
    desiredCity: p.desired_city || "",
    club: state.career?.[state.career.length - 1]?.club_name || "Sans club",
    clubShort: (state.career?.[state.career.length - 1]?.club_name || "HC").slice(0, 3).toUpperCase(),
    league: state.career?.[state.career.length - 1]?.level || "—",
    leagueShort: state.career?.[state.career.length - 1]?.level || "—",
    note: p.note || "—",
    status: { ouvert: "Ouvert aux opportunités", en_observation: "En observation", sous_contrat: "Sous contrat", fin_de_contrat: "Fin de contrat" }[p.status] || "Ouvert",
    profileCompletion: state.completion,
    stats: [
      { label: "VIT", value: 0 }, { label: "TIR", value: 0 }, { label: "PAS", value: 0 },
      { label: "PHY", value: 0 }, { label: "DEF", value: 0 }, { label: "EXP", value: 0 },
    ],
    season: { matchs: 0, buts: 0, reussite: 0, forme: "—", septM: "—", equipe: "—" },
    career: (state.career || []).map((c, i, arr) => ({
      club: c.club_name,
      period: `${c.period_start || "…"} → ${c.period_end || "…"}`,
      detail: [c.level, c.matches ? `${c.matches} matchs, ${c.goals} buts` : null, c.highlight].filter(Boolean).join(" · "),
      current: i === arr.length - 1 && !c.period_end,
    })),
    recommendations: [],
    isEmpty: !p.position && (state.career || []).length === 0,
  };
}
