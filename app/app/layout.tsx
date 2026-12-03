import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { TabBar } from "@/components/demo/TabBar";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "HandballConnect V2 — Démo",
  description:
    "Démo interactive des écrans clés V2 : espace joueur et espace club. Données fictives.",
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${bebas.variable} ${inter.variable} min-h-dvh bg-v2-board font-v2-body text-v2-text`}
    >
      <div className="relative mx-auto min-h-dvh w-full max-w-[420px] px-4 pb-32">
        {children}
      </div>
      <TabBar />
    </div>
  );
}
