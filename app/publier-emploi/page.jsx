import { redirect } from "next/navigation";

// L'ancien formulaire emploi redirige vers le module Emploi
export default function PublierEmploiRedirect() {
  redirect("/emploi/poster");
}
