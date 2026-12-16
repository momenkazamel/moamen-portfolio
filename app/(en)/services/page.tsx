import { ServicesView, servicesMetadata } from "@/components/pages/listing-views";

export const metadata = servicesMetadata("en");

export default function Page() {
  return <ServicesView locale="en" />;
}
