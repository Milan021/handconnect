import { ThreadScreen } from "@/components/demo/ThreadScreen";

export default async function ThreadJoueur({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ThreadScreen convId={id} basePath="/demo/joueur/messages" />;
}
