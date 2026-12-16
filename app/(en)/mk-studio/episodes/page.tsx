import { HubView, hubMetadata } from "@/components/pages/listing-views";

export const metadata = hubMetadata("en");

export default function Page() {
  return <HubView locale="en" />;
}
