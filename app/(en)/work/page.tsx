import { WorkView, workMetadata } from "@/components/pages/listing-views";

export const metadata = workMetadata("en");

export default function Page() {
  return <WorkView locale="en" />;
}
