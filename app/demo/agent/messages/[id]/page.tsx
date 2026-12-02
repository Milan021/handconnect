import { ThreadScreen } from "@/components/demo/ThreadScreen";

export default async function ThreadAgent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ThreadScreen convId={id} basePath="/demo/agent/messages" />;
}
