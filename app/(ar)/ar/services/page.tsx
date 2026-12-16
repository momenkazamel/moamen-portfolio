import { ServicesView, servicesMetadata } from "@/components/pages/listing-views";

export const metadata = servicesMetadata("ar");

export default function Page() {
  return <ServicesView locale="ar" />;
}
