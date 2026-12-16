import { AboutView, aboutMetadata } from "@/components/pages/about-view";

export const metadata = aboutMetadata("ar");

export default function Page() {
  return <AboutView locale="ar" />;
}
