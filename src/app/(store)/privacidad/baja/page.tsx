import { UnsubscribeForm } from "@/components/privacy";
import { noIndexMetadata } from "@/lib/seo";

export const metadata = {
  ...noIndexMetadata("Darse de baja"),
  // Keeps the token in the URL away from other sites.
  referrer: "no-referrer" as const,
};

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  return <UnsubscribeForm token={typeof token === "string" ? token.trim() : ""} />;
}
