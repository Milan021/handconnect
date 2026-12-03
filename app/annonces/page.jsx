import { redirect } from "next/navigation";

// L'ancienne liste d'annonces est remplacée par l'app V2
export default function AnnoncesRedirect() {
  redirect("/app/joueur/annonces");
}
