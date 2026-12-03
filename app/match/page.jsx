import { redirect } from "next/navigation";

// L'ancienne page match est remplacée par le module Matchs & Tournois V2
export default function MatchRedirect() {
  redirect("/app/club/matchs");
}
