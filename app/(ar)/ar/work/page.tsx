import { WorkView, workMetadata } from "@/components/pages/listing-views";

export const metadata = workMetadata("ar");

export default function Page() {
  return <WorkView locale="ar" />;
}
