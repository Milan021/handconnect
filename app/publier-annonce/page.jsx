import { redirect } from "next/navigation";

// L'ancien formulaire de publication est remplacé par celui de l'app V2
export default function PublierAnnonceRedirect() {
  redirect("/app/club/publier");
}
