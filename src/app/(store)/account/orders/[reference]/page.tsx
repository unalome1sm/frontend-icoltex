import { AccountOrderDetail } from '@/components/account';

export default async function AccountOrderPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  return <AccountOrderDetail reference={decodeURIComponent(reference)} />;
}
