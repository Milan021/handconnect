import { redirect } from "next/navigation";

// La phase bêta est terminée — inscription classique
export default function BetaRedirect() {
  redirect("/register");
}
