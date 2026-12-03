import { redirect } from "next/navigation";

// L'ancien dashboard est remplacé par l'app V2
export default function DashboardRedirect() {
  redirect("/app");
}
