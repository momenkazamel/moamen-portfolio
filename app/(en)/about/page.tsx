import { AboutView, aboutMetadata } from "@/components/pages/about-view";

export const metadata = aboutMetadata("en");

export default function Page() {
  return <AboutView locale="en" />;
}
