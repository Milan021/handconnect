"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Chip, Card, Avatar } from "@/components/demo/ui";
import { conversations as demoConversations, getThread } from "@/lib/demo/data";
import { getSessionUser } from "@/lib/playerProfile";
import {
  loadConversation,
  loadMessages,
  sendMessage,
  markAsRead,
  subscribeToMessages,
  formatHour,
} from "@/lib/chat";

type Msg = { id?: string; from: "me" | "club"; text: string; time: string };

export function ThreadScreen({ convId, basePath }: { convId: string; basePath: string }) {
  const demoConv = demoConversations.find((c) => c.id === convId);
  const [mode, setMode] = useState<"loading" | "demo" | "real">("loading");
  const [convName, setConvName] = useState(demoConv?.club || "");
  const [convContext, setConvContext] = useState(demoConv?.context || "");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const userRef = useRef<any>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    (async () => {
      const user = await getSessionUser();
      userRef.current = user;

      // Mode démo : id de démo et pas de session
      if (!user || demoConv) {
        setMessages(getThread(convId).map((m) => ({ from: m.from, text: m.text, time: m.time })));
        setMode("demo");
        return;
      }

      // Mode réel
      try {
        const conv = await loadConversation(convId, user.id);
        setConvName(conv.name);
        setConvContext("Conversation");
        const msgs = await loadMessages(convId);
        setMessages(
          msgs.map((m: any) => ({
            id: m.id,
            from: m.sender_id === user.id ? "me" : "club",
            text: m.body,
            time: formatHour(m.created_at),
          }))
        );
        await markAsRead(convId, user.id);
        setMode("real");

        unsubscribe = subscribeToMessages(convId, async (payload: any) => {
          if (payload.sender_id === user.id) return; // déjà affiché à l'envoi
          setMessages((prev) => [
            ...prev,
            { id: payload.id, from: "club", text: payload.body, time: formatHour(payload.created_at) },
          ]);
          await markAsRead(convId, user.id);
        });
      } catch (e) {
        console.error(e);
        setMode("demo");
      }
    })();
    return () => unsubscribe?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [convId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const body = input.trim();
    if (!body || sending) return;
    setSending(true);
    try {
      await sendMessage(convId, userRef.current.id, body);
      setMessages((prev) => [
        ...prev,
        { from: "me", text: body, time: formatHour(new Date().toISOString()) },
      ]);
      setInput("");
    } catch (e) {
      console.error(e);
    }
    setSending(false);
  };

  const initials = convName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <main className="flex min-h-[calc(100dvh-8rem)] flex-col pt-6">
      {/* En-tête du fil */}
      <div className="flex items-center gap-3 border-b border-v2-line pb-3">
        <Link href={basePath} className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] border border-v2-line bg-v2-field text-v2-muted">
          ←
        </Link>
        <Avatar initials={initials || "?"} tone="blue" size={38} radius={11} fontSize={11} />
        <div className="min-w-0 flex-1">
          <b className="block truncate text-[14px]">{convName || "Conversation"}</b>
          <p className="truncate text-[11px] text-v2-muted">
            {mode === "real" ? "Messagerie instantanée · en ligne" : convContext}
          </p>
        </div>
        {mode === "real" && (
          <Chip tone="green" className="flex-none text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-v2-green" /> Temps réel
          </Chip>
        )}
      </div>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-2.5 py-4">
        {messages.map((m, i) => (
          <div key={m.id ?? i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className="max-w-[80%] rounded-2xl px-3.5 py-2.5"
              style={
                m.from === "me"
                  ? {
                      background: "linear-gradient(135deg,var(--color-v2-blue),#1D4ED8)",
                      color: "#fff",
                      borderBottomRightRadius: 6,
                    }
                  : {
                      background: "var(--color-v2-panel)",
                      border: "1px solid var(--color-v2-line)",
                      borderBottomLeftRadius: 6,
                    }
              }
            >
              <p className="text-[13px] leading-snug">{m.text}</p>
              <p className={`mt-1 text-right text-[9.5px] ${m.from === "me" ? "text-white/60" : "text-v2-muted-2"}`}>
                {m.time}
              </p>
            </div>
          </div>
        ))}

        {/* Action contextuelle (démo uniquement) */}
        {mode === "demo" && demoConv && (
          <Card
            className="mt-2"
            style={{
              background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))",
              borderColor: "rgba(14,116,144,.3)",
            }}
          >
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-v2-cyan">
              Action rapide
            </p>
            <p className="mt-1.5 text-[13px] font-semibold">
              Un créneau d&apos;essai est proposé : jeudi 20 h
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="flex-1 rounded-[12px] py-2.5 text-[12.5px] font-extrabold text-white"
                style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}
              >
                ✓ Confirmer
              </button>
              <button
                type="button"
                className="flex-1 rounded-[12px] border border-v2-line bg-v2-field py-2.5 text-[12.5px] font-bold text-v2-text"
              >
                Proposer un autre créneau
              </button>
            </div>
          </Card>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Zone de saisie */}
      <div className="sticky bottom-[96px] flex items-center gap-2 border-t border-v2-line bg-v2-board py-3">
        <button
          type="button"
          className="grid h-[40px] w-[40px] flex-none place-items-center rounded-[12px] border border-v2-line bg-v2-field text-v2-muted"
          title="Envoyer ma vidéo"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.4 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
          </svg>
        </button>
        {mode === "real" ? (
          <>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Écris ton message…"
              className="flex-1 rounded-[14px] border border-v2-line bg-v2-field px-3.5 py-2.5 text-[13px] text-v2-text outline-none placeholder:text-v2-muted-2 focus:border-v2-cyan/60"
            />
            <button
              type="button"
              onClick={send}
              disabled={!input.trim() || sending}
              className="grid h-[40px] w-[40px] flex-none place-items-center rounded-[12px] text-white transition-opacity disabled:opacity-40"
              style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 11 18-7-7 18-2.5-7.5Z" />
              </svg>
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="flex-1 rounded-[14px] border border-v2-line bg-v2-field px-3.5 py-2.5 text-center text-[13px] text-v2-muted"
          >
            Connecte-toi pour envoyer un message
          </Link>
        )}
      </div>
    </main>
  );
}
